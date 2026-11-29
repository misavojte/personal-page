# Design: the site is a small book

Every page should read like a page of one quiet, hand-set book. The home page
(`src/lib/Home.svelte`) is the reference; look at it before changing anything.

## Rules

- **One paper colour.** `--paper` everywhere. No tinted panels, no cards, no boxes with
  borders, no `bg-white` hover states, no shadows, no gradients, no rounded corners.
- **One ink, one red.** Text is `--ink`, secondary text `--ink-soft`, the only accent is
  `--red` (links' underline, numbers, rings, the dotted road). Hairlines use `--line`.
- **One typeface.** EB Garamond (the Tailwind `font-sans`). Body is 22px (20px on phones);
  secondary text 19px; never smaller than 17px, except image captions and the fact lines
  under the crows, which share one small style (15px, upright, `--ink-soft`).
  No sans-serif, no uppercase tracked labels.
- **Little italic.** Italic is for small labels above a row and titles of journals.
  Never captions, whole paragraphs or navigation.
- **One column.** Running text sits in `.book-col` (640px). Pictures may be wider
  (`.plate-wide`). Chapter and page titles are centred; text is left-aligned/justified.
- **No double titles.** Never a small label above a big heading.
- **Links** in text: ink with a thin red underline (`.book-prose a` or `.book-link`),
  red on hover. A list of links to other pages ends each item with a red arrow.
- **Counts** of things are shown with `Tally` (number in a small ring, label below).
- Works at 390px wide: columns stack, the page never scrolls sideways. The one exception is
  the row of crows: below 900px it stays one row, edge to edge, that travels with the page
  (`book/scrollLinkedRow.ts`): as it rises through the screen it glides from the first crow to
  the last. The page is never pinned or slowed; the row can still be swiped, and with reduced
  motion it is only swiped.

## Crows

The home page is led by six crows: a row of them under the opening is the contents (crow, chapter
name, one small line of fact), and each chapter opens with its crow. A crow is one smooth black
shape with a round eye, a few thin lines and thin straight legs. The only red in a drawing is the
ring at the place the crow is looking. Each crow shows what its chapter is about; none is there
only for decoration.

The footer is the same on every page and stands in for a contact page: e-mail, ORCID and postal
address with a copy button each, the profiles, and a closing line that mirrors the header.

## Shared pieces (already built, reuse them, do not restyle them)

CSS classes in `src/app.css`: `.book-page`, `.book-col`, `.chapter`, `.chapter-head`,
`.stop-ring`, `.section-title`, `.book-prose` (+ `.dropcap`), `.book-link`, `.book-small`,
`.plate` (+ `-wide`, `-frame`, `-center`), `.caption`, `.tally`, `.book-rows`, `.rule`.

Components in `src/lib`:
- `book/ChapterHead.svelte`: dotted line, ring, title; or a crow and the title.
- `book/Tally.svelte`: counts with links.
- `book/PenRule.svelte`: a pen-drawn rule (`short` for the 84px ornament).
- `book/CrowDefs.svelte` + `book/Crow.svelte`: the six crows of the home page, one for each
  chapter (styles `.cw-*` in `app.css`). `ChapterHead` takes `crow={1..6}` to open a chapter
  with its crow.
- `Layout/TitleSectionFact.svelte`: a section title inside a page (`.section-title`).
- `DetailRow.svelte`, `ResearchRow.svelte`: list rows without boxes (`DetailRow` takes
  `names` for an author line with my name in ink).
- `Button.svelte`: outlined ink button; `variant="secondary"` is an underlined link.
- `Header.svelte`, `Footer.svelte`, `HeaderHero.svelte` (page title + breadcrumbs).

The layout (`src/routes/+layout.svelte`) already wraps every page except the home page in
`<div class="book-page page-body">` under the page title, so a page component only needs
`<div class="book-col">…</div>` around its content.

## Item pages (papers, conferences, workshops, projects, software)

- **No fact tables.** Where, when and by whom is the *imprint*: a few soft lines under the title,
  like a book's title page (journal in italic, my name in ink). Page loaders build it with
  `service/imprintService.ts` and the layout passes it to `HeaderHero`. The language of an item
  is named only when it differs from the language of the page.
- **Order: people first, colleagues last.** A paper: the plain-language story and "Read the
  paper"; the questions it answers (first one open); then "The paper itself" as three rows
  between hairlines: abstract (folded), contributions (folded), citation (open, red copy icon,
  no line beneath). A conference: what I brought (talks I gave first), then about the
  conference, then its workshops.
- No "other papers" or previous/next links at the end of an item page.

## Words

- Texts are in the owner's voice: plain, first person, short sentences, slightly irregular
  rhythm. Never invent facts or feelings; use what is in the data files.
- Every visible string exists in English and Czech (`src/i18n/en`, `src/i18n/cs`, or the
  `en`/`cs` fields in `src/lib/data`). After changing `src/i18n/*/index.ts` run
  `npx typesafe-i18n --no-watch`.
- No em dashes in running text.
