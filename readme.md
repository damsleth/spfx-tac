# spfx-tac - Turbo Application Customizer

## What?
A proof-of-concept of doing stuff a little outside the box in SPFx. 

## Why?
Why not?

## Features
* "FakePlaceholder" - Initialize any TAC-component in any dom node, instead of just the top and bottom placeholders.

## Versions

### React
#### 1.4.1
For use with On Premises SharePoint 2019 and SPSE, SharePoint Subscription Edition. Uses Node 8.  
Don't use this version with SharePoint Online, it'd be a waste of time and effort.
#### 1.20
For use with SharePoint Online, uses Node 18 and Gulp / Rushstack build tools.
#### 1.24.2
For use with SharePoint Online, uses Node 22 + Heft build tools and React 18. This is the latest version and the one you should use for new projects.

### Vanilla (Web Components)
#### 1.4.1
For use with On Premises SharePoint 2019 and SPSE, SharePoint Subscription Edition. Uses Node 8.  
#### 1.20
For use with SharePoint Online, uses Node 18 and Gulp / Rushstack build tools.  
If you're already in a Gulp/Rushstack environment, and for some reason can't or won't upgrade to Heft built stack, this is the version to use.
#### 1.24.2
For use with SharePoint Online, uses Node 22 + Heft build tools. This is the latest version and the one you should use for new projects.

## Disclaimer
This is a proof-of-concept, and not a production ready solution. Use at your own risk.  
It is not supported by Microsoft and may break in future versions of SharePoint, or next tuesday for that matter.

## License
WTFPL, see [LICENSE](LICENSE).