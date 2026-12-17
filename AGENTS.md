# Project notes

Website of the Cognitive Electrophysiology and Neurotechnology (CEN) Lab, Magdeburg.

This file is the only place for notes and working rules. Do not keep them in tool-specific folders, private memory or other hidden files.

## Working rules

- Ask questions as plain text in the chat. Do not use multiple-choice popups.
- Commit messages contain only a description of the change. No co-author lines, no "generated with" lines, no mention of AI tools. The same applies to pull requests, code and file names.
- Do not commit tool-specific config folders.
- Commit with the GitHub no-reply address set in this repo's git config, so no personal email becomes public.
- This repository is public. Do not publish anything internal, or personal details that are not already on the site.

## Structure

- `index.html`: all text
- `style.css`: layout and colours
- `images/`: pictures. `team/group.jpg` (2048 px) and `team/group-1024.jpg` are web copies of the photo at the top of the page. Keep full-size camera originals out of the repo.
- `.github/workflows/deploy.yml`: deployment
- `christmas/`: seasonal decorations. One line in `index.html` loads `christmas/christmas.js`; delete that line to switch everything off. They also stop by themselves after the `LAST_DAY` set at the top of that file. Nothing else depends on this folder. Keep light effects slow, nothing may flash.

Plain HTML and CSS with no build step, no web fonts and no tracking. To preview, run `python3 -m http.server 8000` and open <http://localhost:8000>.

## Design

- Very simple, elegant and modern.
- Colours: navy text, purple links, white background.
- No lab logo and no university logo. The EU / Sachsen-Anhalt logo in the Funding section is a funding logo.

## Deployment

Every push to `main` publishes the site to GitHub Pages. The Pages source is set to GitHub Actions and the custom domain is `cenlab.de`.

Build and deploy are separate jobs on purpose. In a single job, the deploy step looked for the uploaded artifact before GitHub had listed it, and failed.

## Content

The text comes from the lab's former university page, [archived in August 2026](https://web.archive.org/web/20260811230529/https://iknd.med.ovgu.de/AG+Dr_+Ciliberti.html). Team names, roles, emails and phone numbers come from a July 2026 copy of the team page, with the roles translated from German. The alumni list was updated by the lab in December 2026. Photos and figures come from the same pages, downloaded from the university's old server (`www.med.uni-magdeburg.de`). Figure credits are copied from the old page.

## Open points

- `cenlab.de` is behind Cloudflare and, as of 17 December 2026, redirected to the old university page. The redirect rule has to go, and the domain needs A records for GitHub Pages: 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153, set to "DNS only". Then turn on "Enforce HTTPS" in the Pages settings.
- Five people have no photo yet and use the placeholder `images/avatar.svg`. To add one, put a square picture in `images/team/` and change that person's `src` in `index.html`. The page crops it to a circle.
- There is no Impressum or privacy page yet.
