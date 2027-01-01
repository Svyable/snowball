# Publishing research sites: Pages acceptance standard

Two publishing modes, one evidence standard. Preserve a working deployment;
choose the simplest mode that meets the project's actual requirements.

## Choose the publishing mode

| Mode | Use when | Public artifact |
| --- | --- | --- |
| Branch: `main` / `docs` | The committed files are already the complete static site. No generated catalog, proof build, or build-time credentials are needed. | The committed `docs/` directory, with `index.html`, local assets and, for plain static output, `.nojekyll`. |
| GitHub Actions | A build, generated data, native proof checks, catalog, larger index, or controlled packaging is required. | A fresh, deterministic, allowlisted output directory uploaded as a Pages artifact. |

Use the repository's actual **Settings → Pages → Build and deployment →
Source**. Selecting a branch and folder or GitHub Actions requires the
appropriate repository permission. Do not migrate an existing working
site merely to standardize its workflow. In Actions mode, constrain
deployment to the authorized publication branch/environment; keep
pull-request checks read-only and separate from deployment.

The [official publishing-source guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
and [custom workflow guide](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)
cover both modes. The
[`configure-pages@v5` enablement input](https://github.com/actions/configure-pages/blob/v5/action.yml)
requires a credential other than the default `GITHUB_TOKEN` when activating
a disabled site. Prefer the owner selecting the publishing source; do not
invent a token, elevate permissions, or claim the site is enabled.

## One acceptance gate for either mode

1. **Inventory.** Record the current source revision, actual publishing
   mode, project base URL, public routes and asset paths. Confirm which
   files are canonical and which are generated. Preserve existing
   navigation, deep-link behavior and user-facing content.
2. **Construct.** In branch mode, inspect the entire public folder. In
   Actions mode, build from the pinned source and dependencies into an
   isolated output folder, copying only intentionally public files.
   Check reproducibility or exact output digests. Never publish secrets,
   workspace files, caches, or private research by accident.
3. **Verify the exact candidate.** Run the project's native checks,
   including required build/proof/catalog verification when relevant.
   Use actual mobile and desktop entry points. Validate the raw HTML
   and image bytes with a crawler that does not execute JavaScript.
   Record the exact PR head and successful workflow/job, not just a
   green badge from another revision.
4. **Deploy only after authorization.** Record the actual merged
   source revision and publishing run/deployment URL. A successful
   Actions deploy is not itself evidence that the CDN serves the
   intended bytes. Branch publishing may advance to the newest source;
   bind the receipt to the deployed revision.
5. **Verify production.** Use bounded retry with a normal GET for every
   expected public page and image, e.g. a `Twitterbot/1.0` user agent.
   Confirm successful HTTP response, media type, initial head metadata,
   image dimensions and exact image digest/bytes. Verify an actual
   public route from a browser at least once. Report a failed fetch,
   stale response, or pending review explicitly; do not loop indefinitely.

An evidence receipt is small and machine-readable where possible:

```json
{
  "sourceCommit": "<actual reviewed SHA>",
  "publishedCommit": "<actual deployed SHA>",
  "publishingMode": "branch-docs or actions-artifact",
  "prChecks": ["<exact-head workflow/job URLs>"],
  "deployment": "<actual deployment run URL>",
  "publicURL": "<verified HTTPS entry point>",
  "crawlerCheckedUTC": "<timestamp>",
  "assetSHA256": "<actual served image digest>",
  "status": "verified, pending, or failed"
}
```

The placeholders above are not verification claims. A proof receipt,
published source location and independent human review are different facts.

## Small, consistent source and author links

For Svyable-owned public Pages, an unobtrusive semantic footer (or an
existing About section) should expose three clear destinations: the actual
site's source repository, Sven Hardy Benson's public GitHub profile, and
the LibLib contributor galaxy. Use text links, natural wrapping, and the
site's existing visual styles. Keep existing useful source/license links
rather than duplicating them. No popup, fixed banner, external widget,
tracking script, extra CSS library, or fragile new dependency is needed.

Adapt this small HTML pattern to the real repository and existing footer:

```html
<footer aria-label="Project and contributor links">
  <a href="https://github.com/Svyable/snowball">Source and license</a> ·
  <a href="https://github.com/Svyable">Sven Hardy Benson</a> ·
  <a href="https://svyable.github.io/LibLib/galaxy/">LibLib Galaxy</a>
</footer>
```

Keep third-party authors, upstream repositories and licenses credited.
Do not claim that a fork's upstream work belongs to Sven. When the site
is based on an external upstream, label the upstream and the Svyable
fork/contributor relationship accurately and retain the upstream link.
Do not insert this credit into an external maintainer's site without
permission. Confirm the links work and remain readable at mobile width.

## Share cards that survive a crawler

- Use initial static `<head>` metadata, not JavaScript-injected tags:
  description, Open Graph site/title/description/type/url/image, image MIME
  type, dimensions, alt text, and X `twitter:card=summary_large_image`,
  title/description/image/alt.
- Use absolute HTTPS URLs with the real GitHub Pages project-path prefix
  and case. Give major static deep routes a relevant title and description.
  Query-driven personalized data cannot produce distinct server-rendered
  metadata on a pure static site; do not promise a personalized card.
- Use a legible, locally hosted and versioned raster image, preferably
  1200×630 JPEG or PNG with a modest byte budget. Keep the same version
  URL for identical artwork; increment it when image bytes change.
  Use meaningful alt text, original or licensed artwork, and no invented
  research metrics. Keep assets in the published folder/allowlist.
- Large-image metadata requests a still preview. It does not guarantee
  social-platform rendering, immediate cache invalidation, impressions,
  or autoplay of GIF/video. Do not claim these based on HTML tests.

The reusable acceptance interface is deliberately small. Adapt the
constants (base URL, routes, image asset and alt text) in Snowball's
[`scripts/check-social-preview.py`](../scripts/check-social-preview.py)
to a site's actual public contract. Its two invocations are:

```sh
# Check the exact folder that would be deployed (not an arbitrary source tree).
python3 scripts/check-social-preview.py docs
# After the authorized deployment, verify crawler GETs and committed JPEG bytes.
python3 scripts/check-social-preview.py docs --live
```

For generated sites, pass the built output directory instead of `docs`.
For PNG art, explicitly adapt and test the dimension/MIME check; the
current checker verifies JPEG, not every raster format. The Snowball
[Pages workflow](../.github/workflows/pages.yml) demonstrates bounded
post-deployment verification; the
[PR validation workflow](../.github/workflows/social-preview.yml)
checks the candidate without deploying.

This is a portable method, not a requirement to change every repository's
publishing mode or install another deployment service.
