---
type: interface
interface: IStatusBarPane
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IStatusBarPane

Controls user-created status bar panes in the lower-right corner of the SOLIDWORKS status bar.

## Remarks

To use a status bar pane in a project, declare it in your project and manage it during the life cycle of the client application and release just before the client application disconnects from SOLIDWORKS. You can create up to five (5) panes.

## Accessors

- `IFrame.GetStatusBarPane`
