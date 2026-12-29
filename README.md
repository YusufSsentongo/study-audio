# Stillread

A lightweight installable text-to-audio PWA. It imports plain `.txt` files, keeps documents and playlists in the browser's IndexedDB, and is designed to run without a server-side account or document upload.

## Run / publish

Serve this folder over HTTPS (GitHub Pages works) or through `http://localhost`; service workers are not available from `file://`. Open it once while online so the app shell and available engine assets can be cached, then it can reopen offline. It uses relative asset paths and can live at a repository subpath.

Imported and typed text remains in this browser profile on this device. Clearing browser site data removes the library. The app does not sync documents between browsers. Browser speech synthesis is offered as a playback fallback when the local voice engine is not present; availability and offline support depend on the device.

## Offline voice engine

The app expects the local meSpeak files at:

- `vendor/mespeak.js`
- `vendor/mespeak_config.json`
- `vendor/en-us.json`

When present, it loads the local English voice, synthesizes playback in short text chunks, and can export a WAV assembled from chunked PCM output. Export is limited to 24,000 characters to keep memory use predictable. Text documents are limited to 100,000 characters. These files are included in this repository and cached on first visit. The app reports an error if they cannot be loaded. No remote speech engine or runtime CDN is used.

## Licensing

The meSpeak.js browser speech engine and its bundled eSpeak-derived voice data are third-party components. meSpeak.js is distributed under the GNU General Public License, version 3 or later (GPL-3.0-or-later); the GPL license and upstream notices are provided in the repository. This PWA's own UI and application code are separate from those vendor components. Review the exact notices shipped with the selected voice bundle before redistribution.
