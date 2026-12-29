# Mattflix architecture

## Goals

Provide a polished, mobile-first streaming catalogue for the existing home media library. The PWA handles discovery and presentation; VLC handles playback.

## Components

### 1. PWA

- Hosted from GitHub Pages when deployment and network security are settled.
- Installable on Android as a Progressive Web App.
- Dark cinematic interface with a red Mattflix identity.
- Home shelves: Featured, Recently Added, Films, TV Shows, Continue Watching and Favourites.
- Detail views for films, series, seasons and episodes.
- Search, filters and library browsing.
- Launches VLC using an Android-compatible media intent/deep link, validated on the target device.

### 2. Local server service

A lightweight service runs on the Debian server at `192.168.0.33`.

Responsibilities:
- Scan configured media roots.
- Identify films from `Title (Year)` filenames.
- Identify series from parent folders.
- Identify seasons from folders such as `Season 1` and `Season 2`.
- Parse common episode markers such as `S01E02` and `1x02`.
- Store a local catalogue and scan state.
- Retrieve and cache artwork and metadata.
- Expose a narrow API for the PWA.
- Resolve a catalogue item to a playable URL without exposing arbitrary filesystem access.

### 3. Media storage

Initial configured roots:

- `/mnt/media/Film`
- `/mnt/media/TV`
- `/mnt/media/Misc`
- `/mnt/media2/Film`
- `/mnt/media2/TV`
- `/mnt/media2/Misc`

These paths must be checked against the actual mounted filesystem before the first scan. The scanner must tolerate a missing or temporarily unavailable root.

## Network and browser security

A GitHub Pages app is served over HTTPS, while a home server commonly uses HTTP. Browsers may block requests from the secure page to an insecure local API, and private-network access restrictions vary by browser.

Do not assume that a public HTTPS PWA can freely call `http://192.168.0.33`. Before choosing the deployment topology, test Android Chrome's current private-network and mixed-content behaviour.

Preferred options, in order of simplicity and reliability:
1. Serve the PWA and API from the same trusted local origin on the LAN, with a secure local HTTPS setup if required.
2. Keep GitHub Pages as the source repository/deployment workflow but provide a local HTTPS origin for actual use.
3. Consider a secure tunnel or VPN for remote access only as a separately scoped feature.

Do not add broad CORS permissions as a substitute for a secure network design. Do not expose the API to the internet.

## Playback

The server returns a playable URL for a selected media item. The PWA attempts to hand it to VLC for Android. Validate:
- Supported URI scheme / Android intent behaviour.
- MIME type handling for common containers.
- URL reachability from VLC.
- Spaces and special characters in paths.
- Authentication, if introduced later.

Initial playback is direct-play only. No transcoding is required.

## Metadata

Use TMDB for movie and television metadata, subject to its API terms and attribution requirements. Keep metadata-provider credentials on the server, never in client-side JavaScript. Cache responses and artwork locally where permitted. Provide a manual correction path for ambiguous matches.

## Scanner rules

### Films
- Parse a trailing year in parentheses, e.g. `Arrival (2016).mkv`.
- Support multiple media roots.
- Ignore non-video files and common sidecar files.
- Avoid duplicate entries when the same title exists on both drives; retain both file locations.

### Television
- Treat the series directory as the show identity.
- Recognise season directories such as `Season 1`, `Season 01`, `S1`.
- Parse episode markers where present: `S01E02`, `S1E2`, `1x02`.
- Episode titles may be absent or inconsistent; use season/episode numbering as the primary key.
- Flag ambiguous files for review rather than silently assigning incorrect metadata.
- Do not require a year in the series folder.

### Misc
- Keep Misc as its own library. Do not force film or television metadata matching.
- Present files with filename, folder context, file type and optional artwork.

## Data and privacy

- Catalogue data is local to the server.
- Do not collect viewing data outside the home service.
- Keep API endpoints read-only for the initial release, apart from explicit scan/admin actions protected on the LAN.
- Never permit arbitrary path reads or path traversal.
