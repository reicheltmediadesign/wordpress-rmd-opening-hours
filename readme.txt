=== RMD Opening Hours ===
Contributors: reicheltmediadesign
Tags: opening hours, business hours, holidays, block, shortcode
Requires at least: 6.8
Tested up to: 7.1
Requires PHP: 8.1
Stable tag: 0.1.15
License: GPLv2 or later
License URI: https://www.gnu.org/licenses/gpl-2.0.html

Manage regular and seasonal opening hours, show them as a block or shortcode, and announce upcoming changes automatically.

== Description ==

RMD Opening Hours lets site owners maintain their own opening hours without touching page content:

* Several sets per site (e.g. "Shop" and "Phone hours"), each with weekly hours and any number of time slots per day.
* Planned periods with different hours or closures (holidays, seasonal hours), optionally repeating every year.
* German public holidays per federal state, configurable per holiday: closed, regular hours or special hours.
* Blocks and shortcodes: opening hours table/list/one-liner, an automatic notice for upcoming changes, and a live "open now" status.
* Notices appear a configurable number of days ahead and disappear automatically; works with page caching.
* Optional schema.org structured data (openingHoursSpecification).
* JSON export/import to move sets between sites.

== Installation ==

1. Upload the plugin zip under Plugins → Add New → Upload, or copy the folder to `wp-content/plugins/`.
2. Activate the plugin.
3. Go to Opening Hours → Add set and enter your hours.
4. Add the blocks to a page or use the shortcodes shown next to each set.

== Frequently Asked Questions ==

= Which shortcodes are available? =

`[rmd_opening_hours set="shop" layout="table"]`, `[rmd_opening_hours_notice set="shop"]` and `[rmd_opening_hours_status set="shop"]`. The set slug is shown in the set list.

= Do notices work with caching plugins? =

Yes. Upcoming notices are embedded (hidden) in the page with their exact display window and revealed by a small script at the right time. Known page caches are also purged when hours are saved and once a day.

== Changelog ==

= 0.1.15 =
* New: option "Table with border lines" for the table layouts: clearly visible lines around every cell and around the table. Off by default; per set, per block and as shortcode attribute `borders`.

= 0.1.14 =
* New: notice options "Show the dates of the period" and "Compact (one line)" for the notice block and shortcode (`dates`, `compact`).
* New: a period of up to seven days with different weekly hours shows only its days in the set editor, each with its date.
* Changed: the hours in a notice start on a new line; turn on "Compact (one line)" for the previous single-line notice.
* Changed: the button in the text import is called "Apply as regular hours".
* Fixed: the text import ignores holiday names and the disclaimer in hours copied from Google Maps.
* Fixed: space below the notice in classic themes, where the following paragraph stuck directly to it.
* Fixed: the hours table no longer shows a line at the top and left only in themes that frame tables (e.g. Twenty Fifteen).

= 0.1.13 =
* Changed: past periods are listed in a collapsed box below the list in the set editor instead of behind a link.
* Changed: the number on the "Periods" tab counts running and planned periods only.

= 0.1.12 =
* New: switch "Show the hours in the notice" per period; turn it off when the name already says it (e.g. "Closed over Christmas"), so the notice no longer ends with "closed" or the times.

= 0.1.11 =
* New: each period in the set editor shows a live preview of its notice, including unsaved changes and the chosen notice style.
* Changed: the fields of a period are grouped into Period, Hours and Notice, matching the Display tab.

= 0.1.10 =
* New: notice style per period (Plain, Box, Accent, Highlight) in the set editor; it overrides the style of the notice block for that period.

= 0.1.9 =
* New: notice block styles "Accent" (bar on the left, very pale fill) and "Highlight" (yellow-to-orange gradient), next to "Plain" and "Box".
* New: live preview in the Display tab of the set editor, including unsaved changes.
* Changed: Display tab grouped into Structure, Format and Options.
* Changed: the editor label on the blocks reads "Opening hours".

= 0.1.8 =
* New: layout "Table (compact)" with narrow cell padding, in the display tab, the block and the shortcode (layout="table-compact").
* Changed: all three blocks are marked in the block editor (dashed outline and label), so generated content can be told apart from page content.
* Changed: the default lead time for notices is 14 days instead of 7; saved settings keep their value.
* Fixed: the notice block shows its placeholder in the editor when a period is scheduled but not yet within its lead time.

= 0.1.7 =
* New: option to group equal days that are not adjacent ("Mon, Wed"), in the display tab, the block and the shortcode (attribute group_equal).
* New: general remark per set (e.g. "and by appointment"), shown below the opening hours.

= 0.1.6 =
* Fixed: period dates are checked when saving instead of while typing; a period with invalid dates is kept for correction (marked "not used") and ignored until then.

= 0.1.5 =
* New: option "Day names" (display tab, block, shortcode attribute days) to show weekdays abbreviated ("Mon") or in full ("Monday").

= 0.1.4 =
* Fixed: the German translation is also used when the site language is "Deutsch (Sie)" (de_DE_formal).

= 0.1.3 =
* New: import opening hours from pasted text (tables, lists, sentences) in the set editor.
* New: "Public holidays" row after Sunday with a default rule for all holidays (closed by default).
* New: layout "Paragraphs" and time format "24-hour with unit" (08:00 – 12:00 Uhr).

= 0.1.2 =
* Update checks read a metadata file attached to each release instead of the rate-limited GitHub API (fixes "HTTP status code: 403" on shared hosting).

= 0.1.1 =
* Time fields complete short input (14 → 14:00).
* Opening hours table uses the full block width.
* Notices are unstyled by default; new block style "Box" for a highlighted box. Placeholder values get their own CSS classes.
* Notices are no longer dismissible by default.
* Clearer message when the GitHub source download was installed instead of the release package.
* Fixed: saving the settings removed the allowed HTML from the notice template.

= 0.1.0 =
* Initial release.
