# Split frontend review

This branch is a copy of the existing GitHub Pages frontend. The published main branch and Render service are unchanged.

## Existing results

The native browser compatibility experiment passed nine checks on the user's device, including cross-origin isolation and shared WebAssembly memory.

## Backend source review

The current backend source in the separate webblox-backup repository (server/blox.ts) sets Cross-Origin-Resource-Policy to same-origin. It does not define a cross-origin resource-sharing policy for the static engine responses. Consequently, simply changing the client hostname would not establish a working cross-origin deployment. The existing gameplay client also uses a service worker and sensitive Roblox session cookies.

## Release requirements

Use only permitted networks, an authorized engine, supported gameplay authentication, narrowly scoped cross-origin access, and authenticated backend access. Do not publish account secrets or proprietary game files. No remote relay or credential collection has been added to this branch.

This is a source review, not a playable deployment or a live cross-origin integration test.
