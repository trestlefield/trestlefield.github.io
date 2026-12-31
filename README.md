# Trestle Field Systems

**Trestle Field Systems** is a founder-led engineering and technology business focused on cloud infrastructure, DevSecOps, reliability and practical software. Our products include KubeBlackbox for Kubernetes incident investigation and **Tadge**, an AI help desk for small businesses and nonprofits.

[Company website](https://trestlefieldsystems.com/) · [Engineering notes](https://trestlefieldsystems.com/engineering.html) · [LinkedIn](https://www.linkedin.com/company/trestlefield-systems/)

## Engineering services

Cloud and infrastructure engineering, secure software delivery, and reliability and incident readiness. Engagements are subject to capacity and an agreed scope. See the [company website](https://trestlefieldsystems.com/services.html) for potential deliverables and contact details.

## Products

| Product | Who it’s for | Status |
| --- | --- | --- |
| [KubeBlackbox](https://trestlefieldsystems.com/products.html#project) | Platform teams investigating Kubernetes failures | [Try the interactive demo](https://trestlefieldsystems.com/kubeblackbox-demo/) |
| [Tadge](https://trestlefieldsystems.com/tadge/) | Small businesses and nonprofits without a dedicated help desk | In private testing · [Try the examples](https://trestlefieldsystems.com/tadge/#demo) |

Cloudflare Pages serves the website from the `trestlefield-systems` project. Open `site/index.html` locally to preview it. Run `node draw.mjs` to regenerate the trestle drawing.

## Publishing

Push changes under `site/` to `main` to publish automatically. [Publish company website](https://github.com/trestlefield/trestlefield.github.io/actions/workflows/website.yml) checks the files, uploads only `site/` to Cloudflare Pages and checks both public homepages. Deployment workflow and tool updates also trigger a release. GitHub Pages serves the legacy redirects in `docs/`.

To retry, use **Run workflow** on `main`. To roll back, revert the website commit on `main`. The `website-production` GitHub environment supplies `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` (Cloudflare Pages Edit). Keep both values out of the repository.

The replay displays precomputed synthetic examples. The Tadge page uses scripted, fictional scenarios. Its controls run in the browser without accessing a device, sending email or connecting to the private application. The recorder, diagnostic engine, deployment configuration and infrastructure tests are maintained separately.

The replay includes its original MIT license notice in the HTML. That notice applies to the included MIT material.
