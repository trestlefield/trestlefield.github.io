# Trestlefield Systems

**Trestlefield Systems** builds KubeBlackbox for Kubernetes incident investigation and is planning **Tadge**, an AI help desk assistant for small businesses and nonprofits.

[Company website](https://trestlefieldsystems.com/) · [Engineering notes](https://trestlefieldsystems.com/engineering) · [LinkedIn](https://www.linkedin.com/company/trestlefield-systems/)

## Products

| Product | Who it’s for | Status |
| --- | --- | --- |
| [KubeBlackbox](https://trestlefieldsystems.com/#project) | Platform teams investigating Kubernetes failures | [Try the interactive demo](https://trestlefieldsystems.com/kubeblackbox-demo/) |
| [Tadge](https://trestlefieldsystems.com/#tadge) | Small businesses and nonprofits without a dedicated help desk | Planned |

Cloudflare Pages serves the website from the `trestlefield-systems` project. Open `site/index.html` locally to preview it. Run `node draw.mjs` to regenerate the trestle drawing.

To publish a new release, commit the website changes, run `git archive --format=zip -o ../trestlefield-public.zip HEAD:site` and upload that ZIP as a production deployment in Cloudflare Pages. GitHub pushes only publish the redirects in `docs/` for visitors with old links.

The replay displays precomputed synthetic examples. Its browser controls work offline. The recorder, diagnostic engine, deployment configuration and infrastructure tests are maintained separately.

The replay includes its original MIT license notice in the HTML. That notice applies to the included MIT material.
