# Clark Nova Typewriter

A typewriter that behaves like a typewriter. Ink is permanent, there is no undo,
the keyboard is the machine's own and not your operating system's, and what comes
out is an A4 sheet at 300 dpi that you can print or post.

**[clarknova.nosocial.net](https://clarknova.nosocial.net)** — a single HTML page,
installable, works offline.

## The story

The name comes from the Clark Nova, the insect-typewriter that talks back to Bill
Lee in David Cronenberg's *Naked Lunch*. The machine underneath is a real one: a
Royal Quiet De Luxe from 1956, in teal — which is where the colour of the keyboard
comes from.

It is an homage to the time before we made documents on computers, when a letter
was a physical object that went by post rather than an email that arrives while
you are still deciding whether to send it. Writing on a machine that cannot
backspace over a mistake is a different act from typing into a text box. You
commit.

What is genuinely surprising is that no app anywhere — web, mobile or desktop —
actually emulates the mechanics. There are plenty of typewriter *fonts*, and
plenty of apps that play a clacking sound while you edit text you can still
delete. What none of them reproduce is the physics: ink that builds up where you
strike twice, overstriking instead of erasing, a carriage that stops at the right
margin until you release it, a bell eight characters before that, a roller that
moves in quarter lines, and a keyboard with the characters a 1956 machine actually
had rather than the ones your OS thinks you want.

So the mechanics here are the point, and they are implemented rather than
suggested.

## From a toy to a tool

Because the sheet is a true A4 page at 300 dpi and prints as an image at that
resolution, the output holds up as a real document rather than a screenshot of a
joke. Applying *"Insist on the Highest Standards"* to something that started as a
tribute is what turned it into something the author uses in earnest.

The clearest case is paper forms — the ones some organisations, banks especially,
still send through the post. In the author's words:

> If you don't bother to send me the PDF by email, why would I bother to fill the
> form in by hand, or scan it and type into a modern PDF editor? I will fill it in
> with Clark Nova, print it, and send it back to you on paper too — on the
> principle of proportional burden.

The workflow is the paper levers: scan the form at A4/300 dpi, pull it in as the
sheet, roll the platen in quarter lines until the type lands in the boxes, type,
print, post.

## Features

### Typewriter mechanics

- **Ink is permanent.** There is no erase, no undo, no delete. Backspace moves the
  carriage left without removing anything, which is how you overstrike — including
  umlauts, by striking a letter and then `"` over it.
- **Ink build-up.** Every strike grows the ink in that cell by a pixel, so striking
  the same character twice does not land identically twice: the letter gets heavier
  and rougher, the way a real slug loads the paper. Each glyph also prints with a
  slight bleed under it.
- **The machine's own keyboard**, not the OS layout: the Clark Nova layout is the
  keyboard of a real 1956 Royal Quiet De Luxe — `½ ¼ ¢ @`, `"` on shift-2, no
  separate number pad, no autocorrect, no dead keys. The name and the spirit come
  from *Naked Lunch*; the keys come from the Royal.
- **Swappable type baskets.** The keyboard can be switched on the Layout tab
  of the About dialog; with any basket but the Clark Nova one in the machine, its
  name is engraved in the pad under the space bar. Twenty layouts in three groups. Typewriters: **Clark Nova** (the original),
  **US English**, **Dvorak**, **Dvorak left hand**, **Dvorak right hand**,
  **German** (QWERTZ), **Russian (ЙЦУКЕН)** and, for fun, **Russian (ЙІУКЕН,
  pre-1917)** — the typewriter before the spelling reform, with І, Ѣ, Ц and Э
  in the digit row, and no 1, 3 or 0 (the typist strikes І, З and О for them,
  as typists did). Its letters follow the period machines; the punctuation on
  its digit row is a reconstruction. Then four old alphabets still written
  today: **Greek**, **Hebrew**, **Arabic** and **Georgian**, each on the keys of
  its own typewriter. The Hebrew and Arabic machines run right to left: the
  carriage starts at the right margin, the margin stop and bell are at the
  left, and Backspace moves right. An Arabic key strikes its letter's joining
  shape and, on shift, its ending shape, as Arabic typewriters did; the machine
  picks initial or medial, final or isolated, by whether the cell before holds
  a letter that reaches forward, and each slug's joining stroke is ruled out to
  the edge of its cell so a word runs together. Greek accents and Hebrew vowel
  points are marks, set over their letter with Backspace.
  Ancient scripts, each in its own face: **Sanskrit** (Devanagari, after
  InScript, with the Vedic signs), **Cuneiform** (by sound: Ca on a consonant's
  key, Ci or Cu on shift, numerals along the top), **Egyptian Hieroglyphs** (the
  uniliteral signs on the keys of their sounds, numerals to a million along the
  top), **Linear A** and **Linear B**. Beyond Unicode, typed by hand only:
  **Quenya** in the tengwar, **Voynich** (the EVA glyphs, with the bench
  gallows), and a script in the manner of the **Codex Seraphinianus**. Unicode
  has no characters for these three, so the machine draws their slugs itself,
  stroke by stroke, and no text file can hold them.
  Keys are matched by position, so your physical keyboard
  types the chosen layout whatever your OS is set to, and the sheet stays in the
  platen when you switch, so one page can carry several scripts. The choice is
  remembered. Every key strikes and moves the carriage on; there are no dead
  keys on any layout. A Devanagari vowel sign is set over its letter the way a
  typist would: Backspace, then the sign.
- **One-handed typing.** The two one-handed Dvorak layouts pull the whole
  alphabet to one side of the board, the commonest letters onto that hand's
  home row. On a phone that puts every letter within reach of the thumb of the
  hand holding it.
- **A face for every script.** Special Elite has only Latin, so Cyrillic
  strikes in PT Mono and Devanagari in Tiro Devanagari Sanskrit, both
  scaled to Special Elite's cap height and set on its baseline so mixed lines
  stay level. No free typewriter face has Cyrillic, so the Cyrillic slugs are
  inked on the way to the paper: set a touch bold, spread along the fibres,
  mottled by the ribbon and worn in the same spots at every strike, like a real
  slug.
  Cuneiform, hieroglyphs and Linear A and B strike in the Noto faces, each sign
  scaled to fill one type cell. Faces are fetched only when something needs them.
- **Carriage discipline.** Home column 11. Bell at column 63. Right margin stop at
  71, where the carriage refuses to go further until you press margin release.
  Hard stop at column 80, where further strikes print in place. Tab stops every
  five columns.
- **Shift and shift lock** as separate mechanisms, with the lock releasing when you
  press shift again.
- **Quarter-line platen roll** from the knobs on either side of the sheet, so the
  type can land between lines — which is what makes form-filling possible.
- **Real typewriter samples** for the strike, space, backspace, carriage return,
  bell, shift and roller — nine recordings, not synthesised clicks.

### Keyboards as XKB files

Clark Nova keeps its keyboards in a simple form of its own — four rows of
character keys, two levels each — and speaks **XKB**, the keyboard format of Linux
(the symbols files of `/usr/share/X11/xkb/symbols`, keys named by their place on
the ISO/IEC 9995 grid), as the way in and out:

- **Load your own layout** on the Layout tab: *Load an XKB file…* takes an XKB
  symbols file — one of the system's own, or one you wrote. A file of many variants
  offers them to pick from, the default one first; `include`s of other blocks in
  the same file are followed, the way the system's files are built. Keysym names
  (`Cyrillic_shorti`), `U0439` and Latin-1 names are all read. Loaded layouts sit in
  the picker under *Your own*, can be removed with ✕, and are kept for the next
  visit. An Arabic letter is struck in its joining shape, as on the built-in
  Arabic layout.
- **What is left out is left out on purpose.** Clark Nova takes from a file what
  its own keys carry: levels 1 and 2 of the four rows. A third and fourth level
  (AltGr), dead keys, key actions, modifier maps and `include`s of other files are
  dropped. It is a typewriter, not an operating system.
- **Download this layout as XKB** writes the layout in the machine as one
  `xkb_symbols` block, every key written out: letters and digits as themselves,
  ASCII punctuation by its keysym name, everything else as `U` and the code point,
  an Arabic key as its letter. These are the files sent to an A.I. agent (see
  below). `xkbcomp` compiles them.

### The page

- **2480 × 3508 px — A4 at 300 dpi**, as a grid of exactly 80 columns × 48 rows
  (31 × 72 px cells).
- **Type set in Special Elite** at 56 px, the size a real machine strikes.
- **Ink that is not black.** Pure black exists in no ribbon and reads as
  artificial, so the type strikes in Pantone 19-4016 TPG "Inkwell", a desaturated
  blue-grey.
- **Pan and zoom** the sheet freely; the view follows the carriage as you type.

### Getting paper in and out

The paper path is on the left roll bar, as two levers at its ends — the platen
knobs still sit between them.

- **Pull a page in** (top lever) — asks what goes in: an **empty sheet**, or an
  image — a previously pulled sheet, a scanned form or a card — to type on top
  of. The image must be 2480 × 3508 px upright or 3508 × 2480 sideways, ±1 px.
- **The pile.** Tick *Put the sheet in the machine on the pile first* in that
  dialog and the sheet you are on is laid aside before the new one goes in. A
  badge on the bottom lever counts the sheets on the pile, and the next pull-out
  saves them all at once, each its own PNG: the pile in the order it was laid,
  then the sheet in the machine. The typist piles sheets the same way when
  a run reaches the bottom margin. Pulling out saves copies and keeps the pile,
  as it keeps the sheet in the machine. The pile is only in memory: reload the
  page and it is gone (the way to start afresh), like a page with coffee spilt on it — paper has no backup
  unless you make copies yourself.
- **Pull the page out** (bottom lever) — save the sheet as a 2480 × 3508 PNG. A
  page that was fed in is offered back under the name it came in under, so a form
  goes back where it came from. The PNG is tagged with an sRGB colour profile
  (`tools/make-srgb-icc.py` builds it), so viewers, editors and print drivers
  show the ink and paper as they look on screen instead of guessing, and with its
  resolution, 300 dpi, so it opens and prints at A4 size.
- Paper goes in and out as an image. To turn a PDF into one, or a typed sheet back
  into a PDF, use **[PDFhero](https://pdfhero.nosocial.net/)**.
- **Reload** for a fresh sheet.
- **Print** — A4 portrait, the sheet at 300 dpi inside a hairline frame, with a
  faint credit line below it. See [Printing](#printing) for the one driver quirk
  worth knowing.

### The rulers

The two rulers count the columns, with the margin stops as red notches. A light
band across the column marks the one the carriage is on.

### The typist

The robot at the top of the right roll bar types a text out on the machine — the
point being plain text that comes off the platen as real typescript, ready to
print. Pressing it opens the typist's dialog, which asks where the text comes
from, then **Type now**:

1. **From the shelf** — a test page for every layout (the one in the machine is
   picked to begin with) or a piece of old writing from the archive, with a
   **Download** button for the plain text file itself.
2. **From a file** — a `.txt` of your own, from a given line (1 to begin with)
   for a given number of lines (an empty sheet's worth between the margins,
   clear of the credit at the foot: 40 upright, 26 sideways; lines past the
   bottom margin go on a fresh sheet). Typed as it is, like the shelf. Tick **Line numbers** to
   put each line's number in the file in the left margin, two spaces off the
   text: the typist backs a space for each digit and two more, types the number
   and two spaces, and is back where the line starts — from line 142, `142  `
   sits just left of the margin.
The dialog has two tabs: **Texts**, for the first two, and the **Turing machine**,
named in honour of Alan Turing, for the last two:

3. **Operator mode** — your own words, typed or pasted into the dialog, under
   `[HUMAN OPERATOR] * Tue, 22 Dec 2026, 07:22` (the time you press Type now)
   and an empty line. Left empty (or only blanks), it types the heading alone and
   leaves the carriage under it for you to type the turn by hand.
4. **A.I. mode** — the operator's assistant answers under
   `[OPERATOR'S ASSISTANT]` and the time it starts. For now the answer says what
   can be said about A.I. mode today. Tick **Answer on a fresh sheet** to have it
   answer at the top of an empty sheet, the sheet in the machine going on the
   pile; it is off again the next time the dialog opens.

Operator mode and A.I. mode are the two sides of an exchange, one turn each. A
turn starts wherever you have put the carriage. Every turn of it ends
with an empty line, and the carriage waits on the line below.

#### A.I. mode with an agent on your own machine

Opened as **`https://clarknova.nosocial.net/?jrock`**, A.I. mode is answered by
an agent running on the same computer — JRock's
[`JRockClarkNova`](https://github.com/ivan-khvostishkov/jrock/tree/main/samples/agents)
— by the protocol **`clarknova/1`**:
[CLARK-NOVA-PROTOCOL.md](https://github.com/ivan-khvostishkov/jrock/blob/main/samples/agents/CLARK-NOVA-PROTOCOL.md).
Without `?jrock` nothing of this runs: the machine never calls the agent, and A.I.
mode gives its usual answer.

- **Finding the agent.** When A.I. mode is picked, the machine asks
  `http://127.0.0.1:47477/clarknova/v1/status` and says under A.I. mode whether the
  A.I. is ready on this machine. Chrome and Edge ask once for permission to reach
  this machine (Local Network Access); allow it. With no agent, A.I. mode gives its
  usual answer.
- **A turn.** Type now types `[OPERATOR'S ASSISTANT]` and the time, then sends,
  as `multipart/form-data`, every Unicode keyboard of the machine as an **XKB
  symbols file** (one `xkb_symbols` block per layout, written out in full, the one
  in the machine first), then the sheets as they stand — the pile in the order it
  was laid, the sheet in the machine last, as 2480 × 3508 PNGs (at most 64). The
  sheets must be upright: a sideways one is refused in the dialog.
- **The answer** comes back as keystrokes, struck as they arrive with no delay of
  the machine's own: Backspace, carriage return, corrections overstruck as on
  paper. It goes through the typist's own path: the board that carries each key
  put in (Dvorak for English), margin release at the stop, a fresh sheet on the
  pile at the bottom margin, right-to-left lines turned, Arabic letters joined,
  marks struck over their letters. Any key stops it. When it ends, the turn's
  empty line follows, as always.
- **No answer** — the agent's `message` is shown in the typist's dialog, and nothing
  more is typed.

The agent runs on your own machine, with your own model. A.I. mode built into Clark
Nova itself, answered by an agent we host, is not free to run: to have it switched
on as the default, please sponsor the typist and write to clarknova@nosocial.net.

Esc closes the dialog; Enter types now (Ctrl+Enter from inside the text).

- **It types on the keys that carry the text.** The typist stays on the layout in
  the machine for as long as it has the next character. When it does not, it puts
  in a layout that does and stays on that one until a character it lacks.
  English is always typed on Dvorak, the typist's fastest board: it never works
  the Clark Nova or US boards, so with one of those in the machine (or Russian,
  say) an English text goes over to Dvorak at its first letter. A German text
  goes on in Dvorak until its first umlaut, then stays in German. The keys it strikes light up, and your layout comes
  back when it is done or you stop it. A reload in the meantime still finds yours.

- It **types rather than draws**: every character goes through the same strike as
  a key press, so it is bound by the same carriage — ink build-up, the bell at
  column 63, the margin stop at 71, 48 rows and no more — and you watch the keys
  light up and hear every blow.
- **Lines are never wrapped.** A line too long for the sheet runs into the right
  margin stop; the typist presses margin release, types on to the end of the
  carriage, and the rest of the line piles up in the last column, each letter
  struck over the one before, as when a typist keeps going without the return. Break
  the lines in the file where you want them broken.
- **Indents are typed, not drawn.** Leading blanks are reproduced with TAB
  presses and then spaces — a line of `      HEADER` comes out as one tab and a
  space — and a tab in the file is one TAB press, because the machine's stops are
  five columns apart. Internal gaps are reproduced the same way, so a table in
  the file stays a table on the page.
- **The file is matched to everything the machine owns.** Each UTF-8 character
  is struck if a key on the current layout carries it (and that key lights up);
  failing that, if a key on any other layout does, or a face carries it though no
  key does — as if the layout had been swapped for that one character, though the
  keyboard on screen stays as it is. So a cuneiform file types on the Clark Nova
  layout, and Latin on the Russian one. Failing all that it strikes the nearest
  thing (an em dash as `--`, smart quotes as straight ones, an accented letter as
  its bare one) and skips what has nothing near. The pre-1917 Russian layout
  keeps its own habit of striking І, З and О for 1, 3 and 0.
- **Right-to-left lines get a right-to-left carriage.** A line whose first
  letter is Hebrew or Arabic is struck from the right margin, the typist
  turning the carriage round before the return, as if swapping machines; a
  number or a Latin word inside such a line is struck from its last character,
  and brackets face the way a reader sees them. Arabic is shaped as it is
  read: each letter in the form its neighbours call for, lam-alef as one slug.
- **Combining marks are typed as a typist would.** A Devanagari vowel sign under
  or over its letter is struck by backing the carriage up a space first; the
  short i, which stands before its consonant on the page, is struck first.
- **A test page per layout** (`paper/test-page*.txt`, on the shelf): every key in both cases
  and, for the modern ones, a pangram in the layout's language.
- **From the archive** (`paper/samples/`, on the shelf): real writing in the old scripts, ready
  for the typist — Rigveda 1.1.1–2 and Bhagavad Gita 1.1 in Devanagari, the
  first line of Gilgamesh and law 1 of Hammurabi in cuneiform (spelled out
  syllabically), the opening of the hymn to Ra from the Book of the Dead of
  Ani, the Pylos tripod tablet Ta 641
  and Athena from Knossos V 52 in Linear B, and the libation formula of
  IO Za 2 in Linear A, the opening of the Iliad in Greek, the number of
  the beast (666) and the twelve foundation stones from the Revelation of John
  in its original Greek, Genesis
  1:1-3 in Hebrew, al-Fatiha in Arabic, and the first
  stanza of Rustaveli's The Knight in the Panther's Skin in Georgian. Each sample is written
  the way the manuscripts and inscriptions write it — Greek in capitals with no
  spaces or accents, Hebrew without vowel points, the Fatiha in the old
  consonant skeleton without dots, Sanskrit and cuneiform with no spaces, words
  divided by the marks the scribes used — and holds the script alone, so the
  typist strikes nothing but the old signs; its source,
  transliteration and translation are in a `.about.txt` note beside it in this
  repository.
- The **keyboard is locked** while it works and the pad drains from teal to grey.
  Pressing any key takes the machine back — that key stops the typist and types
  nothing.
- **Long texts run onto more sheets.** When a run reaches the last line above
  the bottom margin (four rows, as deep as the top one, clear of the credit), the
  typist puts the sheet on the pile, feeds an empty one and types on from its top
  line. The next pull-out saves the whole pile, then the sheet in the machine.
  One run takes at most 24 fresh sheets.

### Typing on a phone

Touch typing on glass has no key edges to feel, so the pad models the aim instead:

- A key types only when the press lands **near its centre**. A press on a key
  border, in the gap between keys, or off-centre is a miss and types nothing.
- A miss **pauses the keyboard for a second**, and every further tap restarts the
  pause. Recovering from a miss means stopping, not hammering on.
- A **crosshair** marks the exact point you touched — teal on a hit, pink on a
  miss — so you can calibrate your aim, and the pad itself flushes pink and fades
  back over the length of the pause.
- The strip below the space bar is inert, so the swipe that switches apps on a
  phone costs you nothing.

## Controls

**Desktop** — Shift = hold shift · Shift Lock = Shift+LeftCtrl · Enter = carriage
return · Backspace = move left without erasing · Tab = next stop · RightCtrl =
margin release · ↑ ↓ = roll the platen · scroll = zoom · drag = pan

**The dialog from the keyboard** — Esc opens the Clark Nova dialog and closes it
again; while it is open nothing types. ← → move between the tabs, ↓ goes down
into the open tab, the arrows move between its buttons as they stand on screen
(↑ from the top row returns to the tabs), and Enter presses. Enter on a layout
fits it and closes the dialog: Esc, ↓, the arrows, Enter. **Shift+Esc** opens the
typist's dialog on the Turing machine tab, ready to type the operator's turn into.
A Shift held when a dialog opens is let go, so it is not left stuck down.

**Mobile** — tap keys to type · hold Shift and tap for uppercase · ▲ ▼ = roll the
platen · pinch = zoom · drag = pan

**Roll bars** — left, top = pull a page in · left, bottom = pull the page out ·
right, top = the typist · the knobs in between = roll the platen

## Printing

The print view drops the whole machine — keyboard, rulers, knobs, nameplate,
cursor — and lays out just the sheet: A4 portrait with 5 mm margins, 196 mm wide
so the footer has room under it, framed with a hairline, credits below in faint
ink.

One caveat if you print through a **PostScript driver such as Adobe PDF**: the
driver may rebuild small text as a Type 3 outline font with no `ToUnicode` map, so
the footer credits copy out as private-use gibberish and Acrobat draws an
oversized text cursor over them. The page itself is fine — the browser's own *Save
as PDF* embeds proper selectable text. To fix it in the driver, set *Printing
Preferences → Advanced → PostScript Options → TrueType Font Download Option* to
**Native TrueType**, and uncheck *Rely on system fonts only* in the Adobe PDF
settings.

## Development

The site is the directory `clarknova.nosocial.net/`: one hand-written
`index.html` with inline CSS and JS, a service worker, a manifest and the audio
samples. No framework, no bundler, no build step — open the file and it runs.

```sh
# static checks: HTML parse errors, duplicate ids, JS and CSS syntax,
# JSON, every href/src/audio/precache reference, every getElementById
npm install --no-save parse5@^7 acorn@^8 css-tree@^2
node tools/validate.mjs clarknova.nosocial.net
```

`VERSION` in `clarknova.nosocial.net/sw.js` is the single source of the release
number: it is the cache-name suffix, the build workflow reads it, and the About
dialog reads it back out. Bump it on every release, or clients keep the old
bundle.

## Credits

Built by [NoSocial.Net](https://nosocial.net) and Ivan Khvostishkov —
[clarknova@nosocial.net](mailto:clarknova@nosocial.net). If the machine is useful
to you, [sponsor it](https://github.com/sponsors/ivan-khvostishkov) — the Donate
button in the About dialog points at the same place.

Type set in [Special Elite](https://fonts.google.com/specimen/Special+Elite),
with [Courier Prime](https://fonts.google.com/specimen/Courier+Prime) and
[EB Garamond](https://fonts.google.com/specimen/EB+Garamond) for the machine
itself. Sounds are recordings of real typewriters.

The *Clark Nova* is a fictional machine from David Cronenberg's 1991 film *Naked
Lunch*, adapted from the novel by William S. Burroughs. This project is an
unaffiliated homage.
