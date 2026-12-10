# spfx-tac

Turbo Application Customizer: a proof-of-concept SPFx Application Customizer that renders components into any DOM node ("fake placeholders"), not just the top/bottom placeholders.

## Layout

One self-contained SPFx project per edition and SharePoint version. There is no root `package.json`; run every command inside a project folder.

| Folder | SPFx | Node | Toolchain | Target |
|---|---|---|---|---|
| `react/1.4.1`, `vanilla/1.4.1` | 1.4.1 | 8 | gulp | SharePoint 2019 / Subscription Edition on-prem |
| `react/1.20`, `vanilla/1.20` | 1.20 | 18 | gulp / Rushstack | SharePoint Online, for gulp-bound environments |
| `react/1.24.2`, `vanilla/1.24.2` | 1.24.2 | 22 | Heft | SharePoint Online, current |

`vanilla` uses Web Components; `react` uses React (17 in 1.20, 18 in 1.24.2).

## Build

```bash
cd react/1.24.2   # or vanilla/1.24.2
npm ci
npm run build     # heft build + package-solution -> .sppkg
npm run start     # heft dev server
```

The 1.20 and 1.4.1 projects build with `npm run build` (gulp) on their own Node versions. CI (`.github/workflows/ci.yml`) builds only the 1.24.2 projects on Node 22.

## Rules

- Leave the 1.4.1 projects alone; they target on-prem SharePoint and Node 8.
- Upgrade a version with `npx -p @pnp/cli-microsoft365 m365 spfx project upgrade --toVersion <v> --output md` and rename the folder to the new version.
- License is WTFPL (`LICENSE`).
