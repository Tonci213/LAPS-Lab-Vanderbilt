# LAPS Lab website

[**View the LAPS Lab website**](https://laps-lab-research.toncirafael.chatgpt.site/)

Anyone with the website link can view the five lab pages without a GitHub account.

A portable copy of the Learning, AI & Pathway Systems Lab website, prepared December 11, 2026. It includes Home, Research, People, News, and Contact. The People page includes Conrad Borchers, Xiaoshan Huang, Jasmine Zhang, Tonci Yason Rafael, Zuzanna Szul, and Harshita Ahuja.

## Preview

Run this command from the repository root, then visit <http://localhost:8000>.

```sh
python3 -m http.server 8000 --directory docs
```

The checked-in `docs/` directory is ready to serve as a static website. The links work when the site is mounted under a repository subdirectory. Deployment and custom domain configuration are separate from this repository.

## Edit the site

- **Page content.** The five files in `wordpress/pages/` contain the original editable WordPress block markup retrieved for this transfer. Edit a member's profile in `people.html` and their homepage card in `home.html`.
- **Shared layout.** `tools/build.py` builds the HTML navigation, footer, accessibility panel and slideshow controls. The static version uses local CSS and JavaScript for the pinned navigation, rotating campus images, moving team cards, and reading settings.
- **Images.** `wordpress/media-map.json` maps the WordPress filenames to portable filenames in `docs/assets/media/`. The map preserves the source page markup. Credits are in [MEDIA.md](MEDIA.md).
- **Styles.** `docs/assets/wordpress-base.css` comes from the saved WordPress styles. `docs/assets/site.css` supplies the portable layout. The WordPress base styles and saved template parts predate the final live design. The static layout is an adaptation of that design.
- **WordPress reference.** `wordpress/earlier-template-parts/` and `wordpress/presets.json` preserve the earlier theme configuration. The current raw pages can be edited in the WordPress block editor. The original WordPress homepage uses a theme-specific carousel block.

After editing the block markup or shared template, rebuild and preview:

```sh
python3 -m pip install -r requirements.txt
python3 tools/build.py
python3 -m http.server 8000 --directory docs
```

## Media availability

All six member portraits are included locally. The static homepage uses Vanderbilt University photographs for its three campus scenes. The three paper illustrations for the research cards still point to the original WordPress uploads. Those downloads required access during the transfer. When an illustration cannot load, its title, research question and link remain usable. To make those images local, place the originals at the paths listed in [MEDIA.md](MEDIA.md) and rebuild.

Changes committed here do not automatically synchronize back to WordPress.
