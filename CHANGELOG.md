# Changelog

All notable changes to this plugin are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [0.1.15] – 2026-12-30

### Added

- **“Table with border lines”** for the table layouts: clearly visible lines around every cell and around the table. Off by default; available per set (Display tab), per block and as shortcode attribute `borders`. Line style via `--rmd-oh-table-border`.

## [0.1.14] – 2026-12-30

### Added

- **Notice options “Show the dates of the period” and “Compact (one line)”** for the notice block and shortcode (`dates`, `compact`). Turn the dates off when the name of the period already contains them.
- **Dates next to the weekdays of a short period**: with “Different weekly hours” and a period of up to seven days, the set editor shows only the days of the period, each with its date. Yearly periods keep the full week.

### Changed

- **The hours in a notice start on a new line** below the name and dates. Turn on “Compact (one line)” to keep the previous single-line notice.
- The button in the text import is called “Apply as regular hours”.

### Fixed

- **Text import of hours copied from Google Maps**: the holiday name below a day (“(Silvester)”) and the line “Die Öffnungszeiten können abweichen.” are ignored instead of ending up as a note.
- **Space below the notice**: in classic themes the following paragraph stuck directly to the notice. The container now has a bottom margin (`--rmd-oh-notice-spacing`, default `1.5em`).
- **Table borders in themes that frame tables**: themes such as Twenty Fifteen drew a line above and left of the hours table only.

## [0.1.13] – 2026-12-14

### Changed

- **Past periods in a collapsed box**: the set editor lists past periods in a collapsed box below the list instead of behind a link.
- The number on the “Periods” tab counts running and planned periods only.

## [0.1.12] – 2026-12-14

### Added

- **“Show the hours in the notice” per period**: turn it off when the name of a period already says it (e.g. “Closed over Christmas”), so the notice no longer ends with “closed” or the times. The separator before the hours (“:”) is dropped as well.

## [0.1.11] – 2026-12-14

### Added

- **Notice preview per period**: each period in the set editor shows its notice as the website would, including unsaved changes and the chosen notice style.

### Changed

- **Period form tidied up**: the fields of a period are grouped into “Period”, “Hours” and “Notice”, matching the Display tab.

## [0.1.10] – 2026-12-14

### Added

- **Notice style per period**: each period in the set editor has a “Notice style” option (Plain, Box, Accent, Highlight). “As set in the block” keeps the style of the notice block or shortcode; any other choice overrides it for that period, e.g. to make a closure stand out. Such notices carry the class `rmd-oh-notice--style-<name>`.

## [0.1.9] – 2026-12-14

### Added

- **Notice styles “Accent” and “Highlight”**: two more block styles for the notice block next to “Plain” (default) and “Box”. “Accent” (`is-style-accent`) has a colored bar on the left and a very pale fill, “Highlight” (`is-style-highlight`) a warm yellow-to-orange gradient. For the shortcode use `class="is-style-accent"`. Colors via `--rmd-oh-notice-accent`, `--rmd-oh-notice-accent-width`, `--rmd-oh-notice-accent-bg`, `--rmd-oh-notice-highlight-bg` and `--rmd-oh-notice-highlight-color`.

- **Live preview in the Display tab**: the set editor shows the opening hours as the website would, including unsaved changes, and updates while you change layout and options.

### Changed

- **Display tab tidied up**: the options are grouped into “Structure”, “Format” and “Options” instead of one long row of dropdowns and switches.
- The editor label on the blocks reads “Opening hours” instead of “Opening hours (automatic)”.

## [0.1.8] – 2026-12-14

### Added

- **Layout “Table (compact)”** (`layout="table-compact"`): the table with narrow cell padding, in the Display tab, the block and the shortcode. The padding can be changed via `--rmd-oh-row-padding-compact`.

### Changed

- **Blocks stand out in the editor**: all three blocks get a dashed outline and the label “Opening hours (automatic)” in the block editor, so generated content can be told apart from page content. Nothing changes on the website.
- The default lead time for notices is 14 days instead of 7. Sites with saved settings keep their value.

### Fixed

- The notice block looked empty in the editor when a period was scheduled but not yet within its lead time. It now shows the placeholder in that case, too.

## [0.1.7] – 2026-11-09

### Added

- **Group equal days that are not adjacent**: new option in the Display tab, the block and the shortcode (`group_equal="yes"`). Days with identical hours share one row even when they do not follow each other, e.g. “Mon, Wed” and “Tue, Thu”. Off by default; needs “Group days with equal hours”.
- **General remark** per set (tab “Regular hours”), e.g. “and by appointment”. It is shown below the hours in every layout of the block and the shortcode and can be styled via `.rmd-oh__remark`.

## [0.1.6] – 2026-09-30

### Fixed

- Periods: date errors are no longer shown while you are still entering the dates, and a period no longer disappears when a date is typed in with the keyboard. The dates are checked when the set is saved; a period with invalid dates is kept (marked “not used”) so it can be corrected, and is ignored until then.

## [0.1.5] – 2026-09-30

### Added

- **Day names** option in the Display tab, the block (“Day names”) and the shortcode (`days="short"` / `days="long"`): abbreviated (“Mon”) or full (“Monday”). The default “By layout” keeps the previous behaviour (full names only in the paragraphs layout).

## [0.1.4] – 2026-09-30

### Fixed

- The German translation is now also used when the site language is “Deutsch (Sie)” (`de_DE_formal`); the plugin was shown in English there.

## [0.1.3] – 2026-09-27

### Added

- **Import from text** in the set editor: paste a copied table, list or sentence such as “Dienstag, Donnerstag: 7 - 16 Uhr”; the parser recognises German and English day names, ranges, lists, several slots per day, “geschlossen”, “nach Vereinbarung” and holiday lines, and shows a preview before applying.
- **“Public holidays” row** after Sunday (table, list, compact and paragraphs), backed by a new default rule for all holidays (closed by default) in the Holidays tab. Single holidays can still override it. Toggle per set, block (“Show ‘Public holidays’ row”) or shortcode (`holidays="no"`).
- **Layout “Paragraphs”**: full day names in bold, one line per time slot, note as its own paragraph.
- **Time format “24-hour with unit”**: `08:00 – 12:00 Uhr`.
- Jest tests for the text parser (`npm run test:js`), also run in CI.

## [0.1.2] – 2026-09-27

### Fixed

- Update checks no longer use the GitHub REST API, whose limit of 60 unauthenticated requests per hour and IP address caused “HTTP status code: 403” errors on shared hosting. The plugin now reads a small `update.json` attached to every release.

## [0.1.1] – 2026-09-27

### Changed

- Time fields in the set editor complete short input: `14` → `14:00`, `1430` → `14:30`, `8.5` → `08:05`.
- The opening hours table stretches to the full block width.
- Notices are unstyled by default; the new block style “Box” (class `is-style-box`) restores the highlighted box. Placeholder values are wrapped in spans (`rmd-oh-notice__name` etc.) for styling.
- Visitors can no longer dismiss notices by default (setting remains available).
- Clearer admin notice when the GitHub “Source code” download was installed instead of the release package.

### Fixed

- Saving the settings stripped the allowed HTML (e.g. `<strong>`) from the notice template.

## [0.1.0] – 2026-09-27

### Added

- Opening hours sets with weekly hours, multiple time slots per day, free-text days and per-day notes.
- Planned periods (closed, same hours daily, alternative weekly hours), optionally recurring yearly.
- German public holidays per federal state with per-holiday rules (closed, regular, special hours) and regional opt-ins.
- Blocks and shortcodes: Opening Hours (table, list, compact), Opening Hours Notice, Open Now Status.
- Cache-safe front-end script for notices and live status, with REST fallback.
- Optional schema.org JSON-LD output per set.
- JSON export and import.
- Settings page, custom capability `manage_opening_hours` with configurable roles, uninstall clean-up (opt-in).
- Help page in the admin area.
- Automatic updates from GitHub releases.
