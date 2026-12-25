# Open Source · lttlin

[Open the collection](https://lttlin.github.io/) · [中文版](https://lttlin.github.io/zh/)

Try open-source projects for games, motion, media, writing and math. Each runs in the browser with a built-in example.

| Tool | Try it | Guide |
| --- | --- | --- |
| [MapDoctor](https://github.com/lttlin/MapDoctor) | [Tile map editor and solvability checker](https://lttlin.github.io/MapDoctor/) | [EN](https://lttlin.github.io/tools/mapdoctor/) · [中文](https://lttlin.github.io/zh/tools/mapdoctor/) |
| [GameForge](https://github.com/lttlin/GameForge) | [Procedural low-poly 3D asset generator](https://lttlin.github.io/GameForge/) | [EN](https://lttlin.github.io/tools/gameforge/) · [中文](https://lttlin.github.io/zh/tools/gameforge/) |
| [PixelForge](https://github.com/lttlin/PixelForge) | [Pixel art editor and sprite sheet generator](https://lttlin.github.io/PixelForge/) | [EN](https://lttlin.github.io/tools/pixelforge/) · [中文](https://lttlin.github.io/zh/tools/pixelforge/) |
| [OpenMotion](https://github.com/lttlin/OpenMotion) | [Spring animation playground for React, Vue and HTML](https://lttlin.github.io/OpenMotion/) | [EN](https://lttlin.github.io/tools/openmotion/) · [中文](https://lttlin.github.io/zh/tools/openmotion/) |
| [LaunchStudio](https://github.com/lttlin/LaunchStudio) | [Screenshot to product video editor](https://lttlin.github.io/LaunchStudio/) | [EN](https://lttlin.github.io/tools/launchstudio/) · [中文](https://lttlin.github.io/zh/tools/launchstudio/) |
| [MediaInspector](https://github.com/lttlin/MediaInspector) | [Local video frame, audio and metadata inspector](https://lttlin.github.io/MediaInspector/) | [EN](https://lttlin.github.io/tools/mediainspector/) · [中文](https://lttlin.github.io/zh/tools/mediainspector/) |
| [AntiSlop](https://github.com/lttlin/AntiSlop) | [Chinese writing and redundancy checker](https://lttlin.github.io/AntiSlop/) | [EN](https://lttlin.github.io/tools/antislop/) · [中文](https://lttlin.github.io/zh/tools/antislop/) |
| [Web2Context](https://github.com/lttlin/Web2Context) | [Saved HTML to Markdown converter](https://lttlin.github.io/Web2Context/) | [EN](https://lttlin.github.io/tools/web2context/) · [中文](https://lttlin.github.io/zh/tools/web2context/) |
| [MathPlayground](https://github.com/lttlin/MathPlayground) | [Interactive geometry, matrices and calculus lab](https://lttlin.github.io/MathPlayground/) | [EN](https://lttlin.github.io/tools/mathplayground/) · [中文](https://lttlin.github.io/zh/tools/mathplayground/) |

## Publishing model

The site at the root is served from this repository’s main branch. Each live tool at its case-sensitive project path is served from the corresponding repository’s gh-pages branch. The guides live here and work without client-side rendering. Launching a tool requires JavaScript.

## Refresh a demo

Use Node.js 24, npm and Git. Keep a clone of each project next to this checkout. The project revisions in [projects.lock](src/projects.lock) are the source snapshots for the demos. Update a revision after reviewing its source. A project push alone does not rebuild the published demo.

```sh
sh src/build-apps.sh
node src/prepare.mjs
node src/render.mjs
node src/social.mjs
node src/check.mjs
```

The build uses git archives of pinned commits and locked npm dependencies. Generated app files stay under ignored output directories. Run a local HTTP server at the repository root to preview the site. Preview each tool under /output/publish/Name/ locally. The site’s direct launch links use project paths on the live host.

The Chinese homepage and guides use the screenshots named by `zhImage` in `src/tools.mjs`. The two Chinese-only tools share one screenshot across both guides. Run the renderer after updating a pinned screenshot, then check both language versions.

For artwork changes, capture the relevant /output/cards/Name.html at 1200 × 630 into share/Name.png once the local font and image have loaded. The homepage cards are named lttlin and lttlin-zh. Their headings and captions come from the same copy as the English and Chinese homepages in [pages.mjs](src/pages.mjs). Commit the generated site, guides and preview images alongside their source.

After review, publish changed app builds individually using the command below, then commit and push the site updates. Use a GitHub no-reply identity for public commits.

```sh
sh src/publish-demo.sh MapDoctor
node src/check.mjs --live
```

## Attribution

The skyline is adapted from the [profile renderer](https://github.com/lttlin/lttlin). Product icons and screenshots come from their respective repositories. See [license notices](licenses/) and the [Manrope font license](assets/Manrope-OFL.txt). No third-party analytics are embedded.
