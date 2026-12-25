---
type: interface
interface: IPropertyManagerPageButton
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IPropertyManagerPageButton

Allows you to access a PropertyManager page button control.

## Remarks

Users can resize PropertyManager pages horizontally in SOLIDWORKS 2006 and later. This change in functionality affects the appearance of the buttons on PropertyManager pages created in SOLIDWORKS 2005 and earlier.

In SOLIDWORKS 2005 and earlier, buttons remained aligned vertically at an indented position when a user resized a PropertyManager page. In most instances, these buttons are now centered when a user resizes a PropertyManager page. However, if a button on a PropertyManager page was aligned at the very left edge of the page and it was the only button on that line, then it is assumed that it was intentionally placed at that position and it will stay at that position if a user resizes the page. Any text on the button will also be left justified inside the button. If a button has a bitmap as its label, then the button remains next to the label instead of being centered.

See Using PropertyManagerPage2 and the Related Objects for more information.

## Examples

- [IPropertyManagerPage2](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IPropertyManagerPage2.html)

## Accessors

- `IPropertyManagerPage2.AddControl`
- `IPropertyManagerPage2.IAddControl`
