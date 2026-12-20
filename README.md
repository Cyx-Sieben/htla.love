# htla.love
How To Love Adriana

# A Little Home For You

A small, mobile-first gift with a daily mailbox, ten garden mazes, a sea-lion beach, five bedtime stories, a three-shot cloud photobooth, a local journal and listening cats.

## Before gifting

Open `dist/data.js`. Change `her` and `me` to the names you use together. Enter `anniversary` as YYYY-MM-DD. Leave the name tokens in the letters themselves so they follow the settings. Set `spotifyClientId` only if you want the Spotify feature. The empty defaults display affectionate wording, hide the day count and leave Spotify disconnected.

## Open locally

1. Unzip the project. Open a terminal in the folder containing this guide.
2. Run `python -m http.server 8000 --bind 127.0.0.1 --directory dist`. On Windows, `py` can replace `python`.
3. Open `http://127.0.0.1:8000/` in your browser. Use Ctrl+C in the terminal to stop the server. A desktop browser can also open the extracted index.html directly for a quick look. Camera permission, offline installation, Spotify and local storage work most reliably on the local server or an HTTPS host.
4. On a phone, open the HTTPS deployment in its normal browser. Use the browser’s Add to Home Screen option where supported. Open the app online once before trying offline mode.

## Private use and hosting

The standalone file can be given directly to your partner. Local photos and journal entries stay in her browser profile. People with access to the same unlocked profile may read saved entries. Clearing its site data removes them. Photos remain in memory until the booth closes, and downloading a strip saves a PNG to the device.

The following free static hosting options normally give anyone with the URL access to the site, artwork and configured letters. For a private online gift, enable host-level visitor access control before sharing the URL. Keep the local copy if you prefer to skip hosting. Spotify sign-in sends the authorized playback requests to Spotify and loads album covers from Spotify when connected.

### Netlify

1. Sign in to Netlify and open the manual deploy page.
2. Drag the extracted `dist` folder onto the drop zone. Its top level contains index.html. The project needs no build command.
3. Open the assigned HTTPS URL. To update it, upload the revised dist folder to the same project’s Deploys page.
4. If you change the URL after configuring Spotify, update the registered redirect URI.

[Netlify manual deployment](https://docs.netlify.com/site-deploys/create-deploys/#deploy-with-drag-and-drop)

### GitHub Pages

1. Create a repository. GitHub Free supports Pages from a public repository. Copy the **contents** of dist into its root. Commit and push the files to main.
2. Open Settings, then Pages. Under Build and deployment, select Deploy from a branch, then main and the root folder. Save.
3. Use the URL displayed by Pages, including the repository path and trailing slash. Asset paths are relative so a repository subdirectory works.

[GitHub Pages publishing sources](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Connect the listening cats

1. Sign in to the [Spotify Developer Dashboard](https://developer.spotify.com/dashboard). Create an app, enter a name and description, and choose Web API. Spotify’s personal access tier requires the app owner to have Premium.
2. In app settings add the exact URI where the site opens. For local testing use `http://127.0.0.1:8000/`. For hosting use the full HTTPS address, including the path and trailing slash. Open this same address whenever connecting. A URL ending in index.html is a different registration.
3. Copy its public Client ID into `spotifyClientId` in dist/data.js. Keep the Client Secret out of the project. Redeploy the updated folder.
4. Under User Management add your girlfriend’s Spotify account email, then save. Personal apps support the owner and up to five additional allowlisted users.
5. On her device, open Now playing, choose Connect Spotify and approve the two playback-reading permissions. Play a song in Spotify. Return to the gift. The cats check the current song on focus and roughly every eight seconds while the tab is visible. Use Disconnect Spotify to clear this tab’s saved connection.
6. If the callback is rejected, check the exact redirect URI. For a 403, check the account allowlist. If playback is paused or a podcast is playing, the song card hides. A rate limit delays polling. Closing the tab can end the session.

[Spotify authorization](https://developer.spotify.com/personal/documentation/web-api/concepts/authorization) · [Redirect URI rules](https://developer.spotify.com/personal/documentation/web-api/concepts/redirect_uri) · [User management](https://developer.spotify.com/personal/documentation/web-api/concepts/user-management)

## Project map

| Path | Contents |
| --- | --- |
| dist/index.html | Mailbox and lobby markup |
| dist/style.css | Responsive colors, typography, themes and motion |
| dist/data.js | Names, date, messages, stories, mazes, moods and paper names |
| dist/app.js | Home, letters, breathing, shared sound and navigation |
| dist/activities.js | Maze, sea lions, reader and journal |
| dist/booth.js | Local camera/upload, frames and PNG export |
| dist/spotify.js | PKCE login, token refresh, polling and listening cats |
| dist/art/ | Original pixel characters, envelope illustration, local pixel typeface and app icons |
| dist/manifest.webmanifest and dist/sw.js | Installation and offline assets |

In a maze, # is a hedge and . is a path. Keep the start at row 2, column 2 and the goal at row 5, column 5 of each 9-by-9 grid. Stories use blank lines between paragraphs. To update the offline asset list after adding files, edit sw.js. Test any changes with reduced motion and a narrow viewport.

## Bouquet and memory stick

The flower stall now opens its own interactive experience. For components, setup, asset sizes and personalization, see [the feature guide](bouquet/README.md).


## Gallery of Us

Open `gallery/editor.html` on the running site. It loads the current album. Add photographs, change captions, or remove frames, then export **album.json**. Keep the exported file as your backup. The editor only changes your draft until you publish it.

Replace `dist/gallery/album.json` in your source project. For this repository's existing GitHub Pages setup, upload the same file as `gallery/album.json` on the **gh-pages** branch. For a manual Vercel deployment, redeploy the updated dist folder. Published photographs on public GitHub Pages are visible to visitors.

The gallery uses ordinary HTML, CSS, JavaScript and JSON with no build step. Each album entry has a `src` (embedded image or relative file path) and a `caption`. An empty array displays an empty museum. Six frames fit on each wall. The sample illustrations can all be replaced. The Flower Stall source lives in `bouquet/`; after editing it, run `npm ci` and `npm run build` there. The build writes directly into `dist/bouquet/`.
