# sponsors

Builds the sponsors wall for [gav4you's projects](https://github.com/gav4you) from
[GitHub Sponsors](https://github.com/sponsors/gav4you), using
[SponsorKit](https://github.com/antfu-collective/sponsorkit).

<p align="center">
  <a href="https://github.com/sponsors/gav4you">
    <img src="https://raw.githubusercontent.com/gav4you/sponsors/main/sponsors.svg" alt="Sponsors" />
  </a>
</p>

## How it works

- `.github/workflows/sponsors.yml` runs every day at 06:17 UTC, and on demand. It
  redraws `sponsors.svg` from the current sponsors and commits it only if it changed.
- `sponsorkit.config.ts` sets the tiers: Supporters (under $25 a month),
  Go SaaS Builders ($25), Team Backers ($100), Founding Corporate Sponsors ($500) and
  Enterprise Sponsors ($1,000). From $25 a month up, the wall shows each sponsor's
  name under their avatar.
- Only current sponsors are drawn. Anyone who cancels drops off on the next run.
  Sponsors who chose to stay private are never drawn.
- With no sponsors yet, the wall shows an invitation to become the first.

## Embed it

```html
<p align="center">
  <a href="https://github.com/sponsors/gav4you">
    <img src="https://raw.githubusercontent.com/gav4you/sponsors/main/sponsors.svg" alt="Sponsors" />
  </a>
</p>
```

## Setup

The workflow needs the `SPONSORS_TOKEN` secret: a classic personal access token of
gav4you's with the `read:user` and `read:org` scopes. Until the secret exists, the
build is skipped with a warning instead of failing.

```sh
gh secret set SPONSORS_TOKEN --repo gav4you/sponsors
gh workflow run sponsors.yml --repo gav4you/sponsors
```

Build locally with `SPONSORKIT_GITHUB_TOKEN=<token> npx sponsorkit --force`.
