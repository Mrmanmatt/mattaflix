# Mattflix roadmap

## v0.1.0 — Foundation and discovery

- [ ] Confirm actual mount points and folder names on Debian.
- [ ] Establish server runtime and service deployment approach.
- [ ] Implement safe media-root configuration.
- [ ] Build scanner for Film, TV and Misc across both drives.
- [ ] Add local catalogue storage and scan reporting.
- [ ] Document installation, backup and update procedures.

## v0.2.0 — Metadata and catalogue

- [ ] Integrate TMDB server-side.
- [ ] Match films by title and year.
- [ ] Match TV shows by folder title.
- [ ] Match episodes by season/episode numbering.
- [ ] Cache poster, backdrop and metadata.
- [ ] Add unmatched/ambiguous media review.

## v0.3.0 — PWA browsing experience

- [ ] Build responsive dark cinematic home screen.
- [ ] Add featured title and horizontal content shelves.
- [ ] Add film, series, season and episode detail pages.
- [ ] Add search, genre filters and sorting.
- [ ] Add install prompt, manifest and service worker.
- [ ] Add Mattflix logo and app icon.

## v0.4.0 — VLC playback

- [ ] Confirm secure LAN URL strategy.
- [ ] Resolve playable URLs through the local API.
- [ ] Integrate VLC handoff on Android.
- [ ] Test common file formats, spaces and special characters.
- [ ] Add playback error handling.

## v0.5.0 — Personal library features

- [ ] Recently Added.
- [ ] Favourites.
- [ ] Recently Played.
- [ ] Continue Watching, subject to reliable playback progress support.
- [ ] Manual metadata corrections.

## Later

- [ ] Incremental background rescanning.
- [ ] Optional remote access through a secure VPN/tunnel design.
- [ ] Multiple user profiles only if genuinely needed.
- [ ] Additional playback clients only if requested.

## Release principles

Each release should include a version update, concise changelog, test notes and any server migration instructions. Do not change the media directory layout without an explicit reason and migration plan.
