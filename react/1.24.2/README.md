# tac-react

## Summary

The React edition of the Turbo App Customizer (TAC). An Application Customizer that
injects a React component into a "fake" placeholder (`.StandaloneList-header`) and, on
Document Set home pages, fetches the classic-mode DocSet field values and renders them.

## Used SharePoint Framework Version

![version](https://img.shields.io/badge/version-1.24.2-green.svg)

Built with the Heft-based SPFx toolchain (SPFx v1.22+), React 18.

## Applies to

- [SharePoint Framework](https://aka.ms/spfx)
- [Microsoft 365 tenant](https://learn.microsoft.com/sharepoint/dev/spfx/set-up-your-developer-tenant)

## Prerequisites

- Node.js `>=22.14.0 <23.0.0`

## Minimal Path to Awesome

- Ensure you are on a supported Node version (e.g. `fnm use 22`)
- In the command-line run:
  - **npm install**
  - **npm run start** _(Heft toolchain — replaces the legacy `gulp serve`)_
  - **npm run build** _(produces the `.sppkg` via `heft package-solution`)_

## Version history

| Version | Date         | Comments                              |
| ------- | ------------ | ------------------------------------- |
| 1.23.2  | July 2026    | React edition on the Heft toolchain   |
| 1.24.2  | December 2026 | Upgraded to SPFx 1.24.2 and React 18 |

## Disclaimer

**THIS CODE IS PROVIDED _AS IS_ WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING ANY IMPLIED WARRANTIES OF FITNESS FOR A PARTICULAR PURPOSE, MERCHANTABILITY, OR NON-INFRINGEMENT.**
