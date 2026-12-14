#!/usr/bin/env bash
# Regenerates the POT file, updates the German PO (and derives the formal
# German PO from it) and compiles MO/PHP/JSON
# files. Requires WP-CLI (wp) with the i18n command; run after `npm run build`
# because JS strings are extracted from build/ so the JSON file names match
# the script paths WordPress looks up.
set -euo pipefail

cd "$(dirname "$0")/.."

wp_bin="${WP_CLI:-$(command -v wp || command -v wp.bat)}"   # Git Bash on Windows only finds wp.bat.
domain="rmd-opening-hours"

"$wp_bin" i18n make-pot . "languages/$domain.pot" \
	--slug="$domain" \
	--domain="$domain" \
	--exclude="src,node_modules,vendor,tests,dist,bin,.github" \
	--headers='{"Report-Msgid-Bugs-To":"https://github.com/reicheltmediadesign/wordpress-rmd-opening-hours/issues"}' \
	--package-name="RMD Opening Hours"

if [ -f "languages/$domain-de_DE.po" ]; then
	"$wp_bin" i18n update-po "languages/$domain.pot" "languages/$domain-de_DE.po"

	# The German translation already uses the formal "Sie", so "Deutsch (Sie)"
	# (de_DE_formal) is derived from it instead of being maintained separately.
	sed 's/^"Language: de_DE/&_formal/' \
		"languages/$domain-de_DE.po" > "languages/$domain-de_DE_formal.po"
fi

"$wp_bin" i18n make-mo languages
"$wp_bin" i18n make-php languages

# WP-CLI 2.x strips the JS strings from the PO files unless told not to;
# WP-CLI 3 dropped that behaviour and rejects the flag.
json_args=( --pretty-print )
if "$wp_bin" help i18n make-json 2>/dev/null | grep -q -- '--purge'; then
	json_args+=( --no-purge )
fi
"$wp_bin" i18n make-json languages "${json_args[@]}"

echo "Translation files updated."
ls -1 languages
