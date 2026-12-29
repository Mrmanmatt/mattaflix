# mattaflix

Mattaflix Media Pi Complete Install

## Mattflix streaming interface

This repository also contains the development of a private, self-hosted streaming-library interface for the Mattflix home media server.

The goal is a mobile-first Progressive Web App (PWA) with a Netflix/Plex-inspired browsing experience. It discovers media on the home server and hands playback to VLC for Android.

### Existing server configuration

| Setting | Value |
|---|---|
| Host | `192.168.0.33` |
| OS | Debian Trixie |
| Media roots | `/mnt/media`, `/mnt/media2` |
| Libraries | `Film`, `TV`, `Misc` |
| Film naming | `Title (Year).ext` |
| TV layout | `Series/Season N/episode files` |
| Playback target | VLC for Android |

These paths reflect the currently reported configuration and must be verified on the server before deployment.

### Project principles

- Keep existing media files and folder layout intact.
- Keep the PWA and server-side catalogue service in this repository, with clear separation.
- Treat the server as the source of truth for media paths and metadata.
- Never expose media-server filesystem paths directly to the browser.
- Prefer direct playback of original files; no transcoding in the initial release.
- Keep the service LAN-first and secure by default.
- Use versioned releases, documented changes and GitHub Issues.

### Planned structure

- `app/`: installable PWA and responsive catalogue UI.
- `server/`: lightweight local API, scanner and metadata integration.
- `docs/`: architecture, setup, naming and release documentation.
- `assets/`: Mattflix branding.

See [Architecture](docs/ARCHITECTURE.md) and [Roadmap](docs/ROADMAP.md).

### Security

The initial deployment is intended for the home LAN only. Do not expose the API or media directories to the public internet. Remote access requires a separately designed secure access method.

### Status

**Planning / foundation — v0.1.0**

No server configuration has been changed by this repository setup.
