# CEN Lab website

Website of the Cognitive Electrophysiology and Neurotechnology (CEN) Lab, Magdeburg.

It is plain HTML and CSS with no build step:

- `index.html`: all text
- `style.css`: layout and colours
- `images/`: pictures

To preview it, run `python3 -m http.server 8000` in this folder and open <http://localhost:8000>.

Every push to `main` publishes the site through GitHub Actions (`.github/workflows/deploy.yml`).
