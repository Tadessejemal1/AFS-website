---
name: ui-ux-pro-max
description: Design intelligence for professional UI/UX — 84 UI styles, 161 color palettes, 73 font pairings, 99 UX guidelines, and 25 chart types. Use when the user asks to design, restyle, pick colors/fonts, build a landing page, dashboard, or component, or review UI/UX.
---

# UI/UX Pro Max

Comprehensive design system knowledge bundled from
https://github.com/nextlevelbuilder/ui-ux-pro-max-skill (v2.6.2).

## When to use

Trigger this skill for any of:
- New page / landing / dashboard / component design
- Choosing a visual style, color palette, or typography pair
- UI review, accessibility check, or UX polish
- Dark mode, charts / data viz, or stack-specific best practices

## How to use

1. Read `templates/base/quick-reference.md` for the design checklist.
2. Read `templates/base/skill-content.md` for the full workflow (design
   system generation, domain search, reasoning rules).
3. Data lives under `data/` (CSV catalogs for styles, colors, typography,
   UX rules, charts).
4. Python helper scripts under `scripts/` (e.g. `search.py`) can be run
   from the sandbox with `python3` when a lookup is needed:
   `python3 .agents/skills/ui-ux-pro-max/scripts/search.py "<query>" --design-system`

Prefer reading the CSV data directly for one-off lookups; use the scripts
when the workflow calls for parallel domain search or reasoning.
