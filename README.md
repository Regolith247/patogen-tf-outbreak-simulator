# PATHOGEN TF // OUTBREAK SIMULATOR

A browser outbreak console for a transformation-fiction pathogen. You log a subject, then advance the infection one observation at a time — hair, skin, face, skeleton, hormones, voice, neurology, reproduction — until the case closes on a stable endpoint or an unstable mutation.

The observation text is the existing case file. Subjects are adults, 18–60.

## Run it

No build step and no server-side code. Any static host is enough.

Open `index.html` in a browser, or from this folder:

```bash
python3 -m http.server 8080
```

Then visit `http://127.0.0.1:8080/`.

Fonts load from Google Fonts when you are online. Offline, the page falls back to the monospace fonts already on the machine. The outbreak logic does not use a network.

Check the case generator without a browser:

```bash
node tests/engine.test.mjs
```

## Controls

- **Designate** a name, biological sex, and age. Ethnicity is optional. A match such as "Korean" or "East Asian" steers the ancestry signal; a blank field lets the strain choose.
- **Initiate infection** (or press Enter in the form). The strain is pinned to a seed.
- **Advance** through observations. Enter or → also advances when you are not typing in a field.
- Earlier observations collapse. Open a line to read it again. The identity dossier declassifies as each body system is logged, and residual imaging fills whatever is still sealed when the case closes.
- **New subject** clears the open file. Logged cases stay in this browser.
- **Live session** copies a case link. Opening that link replays the same infection. There is no remote server.
- **Sound** toggles the interface tones. The bottom ticker pauses while the pointer is over it, or while it has keyboard focus.
- **Clear local log** (inside Live session, confirm on the second click) removes cases you filed. The five reference cases stay.

## GitHub Pages

The site is a static root: `index.html`, `css/`, and `js/`.

1. Push the branch you want to publish (usually `main`) to GitHub.
2. Open the repository **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose that branch and the folder **`/ (root)`**, then save.
5. After the deploy finishes, the console is at `https://<user>.github.io/patogen-tf-outbreak-simulator/`.

Project pages serve the site from that subpath. Links in this project are relative, so assets and case links keep working there. A custom domain, if you add one, is also set on that Pages screen.
