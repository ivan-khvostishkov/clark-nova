#!/usr/bin/env python3
# Builds the sRGB profile the sheet is tagged with when it is pulled out: a
# compact ICC v2 display profile (the version older viewers and print drivers
# still read) with the sRGB primaries adapted to D50 and the sRGB curve as a
# 1024-point table. Prints it zlib-compressed in base64, which is what goes
# into SRGB_ICC_Z in index.html. With Pillow installed it first checks the
# profile against LittleCMS's own sRGB: every colour must come back within one
# level, which is rounding.
#
#   python3 tools/make-srgb-icc.py
import struct, zlib, base64, io, random

def s15(v): return struct.pack('>i', round(v * 65536))
def xyz(x, y, z): return b'XYZ ' + b'\0' * 4 + s15(x) + s15(y) + s15(z)
def pad4(b): return b + b'\0' * (-len(b) % 4)

def desc(s):
    a = s.encode('ascii') + b'\0'
    return (b'desc' + b'\0' * 4 + struct.pack('>I', len(a)) + a
            + struct.pack('>II', 0, 0) + struct.pack('>HB', 0, 0) + b'\0' * 67)

def text(s): return b'text' + b'\0' * 4 + s.encode('ascii') + b'\0'

def eotf(v): return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
N = 1024
curv = b'curv' + b'\0' * 4 + struct.pack('>I', N) + b''.join(
    struct.pack('>H', round(eotf(i / (N - 1)) * 65535)) for i in range(N))

tags = [
    (b'desc', desc('sRGB IEC61966-2.1')),
    (b'cprt', text('No copyright, use freely')),
    (b'wtpt', xyz(0.9642, 1.0, 0.8249)),
    (b'rXYZ', xyz(0.4360657, 0.2224884, 0.0139160)),
    (b'gXYZ', xyz(0.3851471, 0.7168732, 0.0970764)),
    (b'bXYZ', xyz(0.1430664, 0.0606079, 0.7140961)),
    (b'rTRC', curv), (b'gTRC', None), (b'bTRC', None),  # the three share one curve
]
off = 128 + 4 + 12 * len(tags)
table, data, last = b'', b'', None
for sig, body in tags:
    if body is None:
        table += sig + last; continue
    last = struct.pack('>II', off + len(data), len(body))
    table += sig + last
    data += pad4(body)
body = struct.pack('>I', len(tags)) + table + data
size = 128 + len(body)
hdr = (struct.pack('>I', size) + b'\0' * 4 + struct.pack('>I', 0x02100000)
       + b'mntrRGB XYZ ' + struct.pack('>6H', 2026, 1, 1, 0, 0, 0) + b'acsp'
       + b'\0' * 4 + b'\0' * 4 + b'\0' * 8 + b'\0' * 8 + struct.pack('>I', 0)
       + s15(0.9642) + s15(1.0) + s15(0.8249) + b'\0' * 4 + b'\0' * 44)
assert len(hdr) == 128
icc = hdr + body


# Against LittleCMS: every colour through ours into its sRGB comes back the same.
try:
    from PIL import Image, ImageCms
except ImportError:
    Image = None
if Image:
  mine = ImageCms.ImageCmsProfile(io.BytesIO(icc))
  ref = ImageCms.createProfile('sRGB')
  im = Image.new('RGB', (64, 64))
  random.seed(1)
  im.putdata([tuple(random.randrange(256) for _ in range(3)) for _ in range(64 * 64)])
  for intent in (0, 1):
      out = ImageCms.profileToProfile(im, mine, ref, renderingIntent=intent)
      d = max(abs(a - b) for p, q in zip(im.get_flattened_data(), out.get_flattened_data()) for a, b in zip(p, q))
      print('intent', intent, 'max channel difference', d)
      assert d <= 1, 'profile does not match sRGB'
  print('profile name:', ImageCms.getProfileDescription(mine).strip(), '| bytes', size)
z = zlib.compress(icc, 9)
print('compressed', len(z))
print(base64.b64encode(z).decode())
