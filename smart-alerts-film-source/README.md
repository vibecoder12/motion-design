# Smart Alerts Film - source set
Open "Smart Alerts Film.html" from a static server (e.g. npx serve .). It loads the
.jsx/.js modules and assets/ via relative paths, so file:// will not work.
Click the green Record button (bottom-left) to play clean full-screen, then
screen-record the tab to export an MP4.
Load order: React/ReactDOM/Babel (CDN) > animations.jsx > motion-techniques.jsx >
frondex-ui.jsx > nc-cursor.jsx > smart-alerts-ui.jsx > cc-cascade3.jsx >
smart-alerts-film.jsx (the film; the SCENES registry is near the bottom).
Note: single-file portability shim sa-img-data.js was omitted to keep this lean;
the film runs fully from assets/. Edit brand tokens in frondex-ui.jsx.
