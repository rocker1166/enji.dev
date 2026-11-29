#!/usr/bin/env bash
# Snapshot the GitHub contribution calendar for the landing page heatmap.
# Run from apps/enji.dev with `gh` signed in as the site owner, then commit the JSON.
set -euo pipefail
gh api graphql -f query='{viewer{contributionsCollection{contributionCalendar{totalContributions weeks{contributionDays{date contributionCount contributionLevel}}}}}}' \
  --jq '.data.viewer.contributionsCollection.contributionCalendar as $c
    | ($c.weeks | map(.contributionDays) | add) as $d
    | { total: $c.totalContributions, from: $d[0].date, to: $d[-1].date,
        weeks: ($c.weeks | map(.contributionDays | map([.contributionCount,
          ({NONE:0,FIRST_QUARTILE:1,SECOND_QUARTILE:2,THIRD_QUARTILE:3,FOURTH_QUARTILE:4}[.contributionLevel])]))) }' \
  > src/contents/index/github.json && npx prettier --write src/contents/index/github.json >/dev/null
echo "wrote $(jq .total src/contents/index/github.json) contributions"
