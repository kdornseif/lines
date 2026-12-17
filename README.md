# lines

**Get your squads lined up.**

lines is an installable, offline-first web app for planning a festival with your crew: the full EDC Thailand 2026 timetable (18 to 20 Dec, Rhythm Park Phuket), favourites, named routes per squad, overlap comparison, walking times, and route sharing through a Google Sheet.

Live app: **https://kdornseif.github.io/lines/**

## Install on a phone

1. Open https://kdornseif.github.io/lines/ in Chrome (Android) or Safari (iPhone).
2. Android: tap the ⋮ menu, then **Add to home screen** and **Install**. iPhone: tap Share, then **Add to Home Screen**.
3. Open lines once from the home screen icon while you have signal. A toast says "lines is saved for offline use". From then on it opens with no signal at all.

Your favourites and routes are stored on the phone. Everything works offline except publishing and browsing through the shared Google Sheet.

### Sharing with your squad

**⚙ Settings → Friends → 👥 Shared routes & favorites** publishes your routes and, separately, your ♥ favorites list to the shared sheet. Friends tap **Browse shared** and load what they want. A friend's favorites never mix with your own ♥ or your routes: they show as a small number on each heart, as "Also a favorite of …" in a set's details, and as the **👥 Friends' ♥** filter under Settings › Quick. Untick and load again to remove them. Favorites use the same Apps Script and sheet as routes (one row per person, marked `fav` in the Line column), so the script needs no redeploy.

### Moving routes from the old standalone HTML file

The installed app has its own storage, separate from the HTML file you may have used before. To bring your routes across:

1. In the old file, tap **💾 Save** (called **⬇️ Download** in lines). That writes a copy with your routes to Downloads.
2. In lines, open **⚙ Settings → Friends → 📂 Import saved file** and pick that download.

Routes are merged: new routes are added, routes that already exist get the missing sets added. Single routes can also move with **📤 Share** codes.

## Updates

Every push to `main` publishes a new version automatically (GitHub Actions, about a minute). The version is shown under **Venue, rules & about → lines**, stamped as `YYYY.MM.DD-HHMM-commit` in Phuket time.

An open app checks for a new version when it comes back to the foreground and every 30 minutes. When one is ready, a bar says "A new version of lines is ready" with **Reload**. Nothing changes under you mid-set. **🔄 Check for updates** in the About section forces a check.

## Repository layout

| File | What it is |
| --- | --- |
| `index.html` | The whole app for EDC Thailand 2026: data, styles and code in one file. Festival-specific parts sit between `@fest:NAME` / `@end:NAME` markers |
| `festivals/<id>/` | Replacement regions for another festival (Tomorrowland Thailand 2026 = `tml26`). `tools/build-festivals.py` builds its page from index.html, so every feature reaches every festival |
| `tools/gen-tml26-data.py` | Generates the Tomorrowland timetable/artist region from `tools/tml26_sched.py` and `tools/tml26_artists.py` |
| `tools/gen-tml26-links.py` | Generates `festivals/tml26/links.json` (Instagram, Spotify, SoundCloud and bio links per artist) from the research in `tools/tml26_links_src.py` |
| `sw.js` | Service worker: caches the app for offline use, handles updates |
| `manifest.webmanifest` | Name, icons and colours used when installing |
| `icons/` | App icons (regenerate with `python3 tools/make-icons.py icons`) |
| `.github/workflows/pages.yml` | Builds `_site/`, stamps the version, deploys to GitHub Pages |

`__APP_VERSION__` in `index.html` and `sw.js` is replaced by the workflow. A local copy shows version `dev`.

To try it locally: `python3 tools/build-festivals.py` (writes the Tomorrowland page next to index.html; don't commit it), then `python3 -m http.server` in this folder, then open http://localhost:8000/ (service workers need `https` or `localhost`, not `file://`).

## One-time setup (owner)

1. **Make the repository public:** Settings → General → Danger Zone → Change visibility → Public. (GitHub Pages on a free account only publishes public repositories.)
2. **Turn on Pages:** Settings → Pages → Build and deployment → Source: **GitHub Actions**.
3. **Publish:** Actions → "Publish lines to GitHub Pages" → **Run workflow** (or push to `main`). When it turns green the app is live at https://kdornseif.github.io/lines/.

## License

© 2026 Korvyn Dornseif. Licensed under [CC BY-NC-ND 4.0](LICENSE): share it unchanged, with credit, for free. No commercial use and no distributing modified versions. Not affiliated with Insomniac or EDC; artist names and set information belong to their owners.
