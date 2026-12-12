# Shreeyash G. — Portfolio

A static portfolio site (HTML, CSS, JavaScript). No build step, no backend, no external libraries.

## Fill in before sharing

| What | Where |
|---|---|
| Email, LinkedIn, GitHub, YouTube | `CONFIG` at the top of `js/script.js` |
| Project repo and demo links | `data-url=""` on each project in `index.html` |
| Certificate links | `data-url=""` on each certification in `index.html` |
| Your photo | Add `assets/images/profile.jpg` (square, about 600×600, under 150 KB), then change `profile.svg` to `profile.jpg` in `index.html` and remove “(placeholder)” from its alt text |
| Resume | Replace `resume/resume.pdf` (keep the same name). The included one has `[Add …]` placeholders |
| Your web address | Replace every `YOUR-USERNAME` in `index.html` |

Also read through the project descriptions and “What I practised” points, and edit anything that does not match your own experience.

## Preview on your computer
Unzip the folder and double-click `index.html`.

## Deploy to GitHub Pages
1. Sign in at github.com and create a **public** repository named `portfolio`.
2. Choose **uploading an existing file**, then drag in everything **inside** the `portfolio` folder (`index.html` must sit at the top level of the repository). Commit.
3. `.nojekyll` is a hidden file and may be skipped by drag and drop. If it is missing, choose **Add file → Create new file**, name it `.nojekyll` and commit.
4. Open **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch `main`, folder `/ (root)`, and save.
5. After a few minutes the site is at `https://YOUR-USERNAME.github.io/portfolio/`.

To refresh the LinkedIn preview after changes, paste the address into LinkedIn's Post Inspector.

## Add a certification
In `index.html`, find the comment `ADD A CERTIFICATION`, copy one `<article class="cert …">` block and edit it. The counter updates itself. When you finish a planned course, also remove it from “Currently learning” and update `resume.pdf`.

## Fonts
Inter (SIL Open Font License 1.1) is bundled in `assets/icons/`. https://github.com/rsms/inter
