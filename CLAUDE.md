# Rackwork — project notes

A personal kettlebell workout web app. Static site, no build step, no
backend — hosted on GitHub Pages, added to the iPhone home screen via
Safari's "Add to Home Screen." All user data (log entries, pasted demo
links) lives in the browser's `localStorage`, scoped to one device.

## Files

- `index.html` — markup only. Links to `style.css` and `app.js`.
- `style.css` — all styling. One file, organized top-to-bottom roughly
  in the order things appear on screen (header → tab chips → exercise
  cards → detail sheet → log view → workout builder → tab bar).
- `app.js` — all logic. Organized in numbered sections (search for
  `---- N.` comments): exercise data, storage helpers, the Rack
  (browse) view, the detail sheet, the Log view, nav/boot, then the
  workout builder.

Nothing here needs `npm install` or a bundler. Editing any of the
three files and reloading the page (or pushing to GitHub) is the whole
workflow.

## Data model

All exercises live in one object, `WORKOUTS`, near the top of `app.js`:

```js
const WORKOUTS = {
  CategoryName: [
    { name:"Exercise Name", sets:3, reps:"10-12", rest:"60s",
      steps:["step one", "step two", ...],
      image:"", video:"", source:{name:"...", url:"#"} },
    ...
  ],
  ...
};
```

- `sets` can be a number or `""` for time/cardio-based moves.
- `video` accepts a YouTube URL (embeds and plays inline, including
  Shorts) or an Instagram URL (shows a tap-to-watch card — Instagram
  doesn't allow inline reel playback on outside sites, that's a
  platform restriction, not a bug).
- Categories currently: Power, Pull, Lower Body, Press, Core.
- `findByName(name)` looks up `{cat, ex}` by exercise name across every
  category — use this instead of hardcoding a category when you just
  need "the exercise called X."

To add an exercise: add an entry to the right category array in
`WORKOUTS`. It automatically appears in the Rack tab, the Build tab's
category pickers, and the Complex movement picker (which is generated
from *every* exercise in `WORKOUTS`, not a separate curated list).

## The three tabs

- **Rack** (`view-browse`) — category chips + exercise cards. Tapping
  a card opens the detail sheet (`openSheet()`), which shows steps,
  demo video/image, and a reference link.
- **Log** (`view-log`) — a simple form + list, backed by `localStorage`
  key `rw_log_v1`. Deliberately kept minimal — a calendar/streak view
  was tried and removed because it added more than it was worth for a
  single-user log.
- **Build** (`view-build`) — generates a workout in one of three
  styles: **Superset** (legs+upper paired sets + a core finisher,
  matches the user's normal 10-set gym day), **Complex/chipper** (a
  sequence of moves done back-to-back for time), and **Interval**
  (work/rest timing, rotating exercises). See `generateSuperset()`,
  `generateComplex()`, `generateInterval()`, and the shared
  `renderPlan()` that draws whichever style ran.

Build settings persist in `localStorage` (`rw_gen_v1`) and get
restored on load via `initBuilder()`.

## Known gotchas (hit these already, don't re-hit them)

- **Script execution order matters.** `app.js` is a plain script (no
  `defer`/`type=module`), so it runs top-to-bottom as the browser
  parses it. `boot()` — which touches nearly everything — must be the
  *last* line in the file, after every `const`/`let` it depends on.
  Calling it earlier throws "Cannot access 'X' before initialization"
  (temporal dead zone), which has bitten this project before.
- **`<script src="app.js">` sits before the bottom tab bar in
  `index.html` on purpose.** The tab buttons use inline
  `onclick="switchView(...)"`, so they don't need to exist yet when
  the script runs — only need to exist by the time someone can click
  them, which is always true by then. Don't "fix" this ordering.
- **Instagram embeds can't play inline** — that's a platform
  restriction (same for every external site), not something to debug
  here. YouTube (including Shorts) does play inline via `videoEmbed()`.
  A YouTube video refusing to embed ("error 153") means the uploader
  disabled embedding for that video specifically — swap the link,
  nothing to fix in code.
- **The Complex movement picker pulls from every exercise
  automatically** (`COMPLEX_ORDER = Object.values(WORKOUTS).flat()...`).
  Don't reintroduce a separate curated list here — that was the
  original design and it silently hid exercises from the picker.
- When editing with string-replace tools: this file used to be one
  1,300+ line HTML file, and a few edits accidentally left duplicate
  trailing fragments behind (leftover closing braces/functions from a
  previous version of a function). If a syntax check fails after an
  edit, suspect a stray duplicate block before assuming the new code
  is wrong.

## Testing a change

There's no test suite — this is a personal tool. After any edit:
1. Open `app.js` in a syntax checker (e.g. `node --check app.js`) —
   catches the most common mistake (a stray brace or duplicate
   function) before it ever reaches the phone.
2. Sanity-check in a browser if the change touches layout or a video
   embed — those don't show up in a syntax check.
3. Push, wait ~1 minute for GitHub Pages to redeploy, then hard-refresh
   on the phone (Safari can cache the old version).
