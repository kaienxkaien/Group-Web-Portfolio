Open `index.html` (or serve the folder with any static server).

```
index.html            Hub (Stitch design: starfield landing -> side-panel + portfolio view)
hub/                  Hub-only files: hub.css, tailwind.css, hub.js, avatars/
portfolios/
  niegas/             James Justhin Niegas      (index.html)
  olivar/             Christopher Denmark Olivar (index.html)
  reyes/              Jhaycee Reyes             (index.html)
  tabiano/            Ronnie Jr. Tabiano        (index.html, was portfolio.html)
  vidal/              Adrian Myles Vidal        (index.html)
  wapili/             Isaac Manuel Wapili       (index.html)
```

Each portfolio is self-contained in its own folder and also works on its own
(open `portfolios/<name>/index.html`). The hub loads them in an iframe, so one
member's CSS/JS can't affect another's. To add Member 7: drop a folder in
`portfolios/`, add an entry to `PORTFOLIOS` in `hub/hub.js`, and replace the
"Coming Soon" button in `index.html`. Deep links work: `index.html#wapili`.
