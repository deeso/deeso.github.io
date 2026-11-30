# Personal site

A static personal site built with plain HTML, CSS and JavaScript. It has an About section, work history, a CV download, a projects section with tag filters, and links (LinkedIn, GitHub, email). There's no build step and nothing to install.

## Edit your content

Change your text in **`data.js`**. The page builds itself from that file.

- `links`: add your LinkedIn URL here. It appears in the header and in the contact section.
- `cv`: put your PDF at `assets/cv.pdf`. Printing the page also gives you a clean CV layout.
- `photo`: put an image at `assets/profile.jpg`. If there's no image, the site shows your initials.
- `projects`: each project's `tags` become the filter buttons.
- `githubUser`: optional. Set it to show your latest public repos, loaded live from the GitHub API.

## Pages

- `index.html`: the home page (about, experience, projects, patents, contact)
- `opportunities.html`: the "Work with me" page. Its text comes from `connect` in `data.js`.

## Preview locally

Run `python3 -m http.server 8765` in this folder, then open http://localhost:8765. You can also double-click `index.html`, but the archive links only work through a server.

## Publishing

This folder is the `deeso/deeso.github.io` repo. GitHub Pages serves the `master` branch root at https://deeso.github.io. To update the site, edit `data.js`, then run:

```bash
./publish.sh "Update site"
```

The script adds a version tag to the CSS and JS links, so visitors get fresh files instead of cached ones, and then it commits and pushes.

## Blog archive

The old Pelican blog (2014–2017) lives in `archive/` and is served at https://deeso.github.io/archive/. Its links were rewritten to point there.
