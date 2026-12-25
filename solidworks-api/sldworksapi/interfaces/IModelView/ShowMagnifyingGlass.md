---
type: method
interface: IModelView
member: ShowMagnifyingGlass
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [ui]
---

# IModelView.ShowMagnifyingGlass

Shows the Magnifying Glass tool at the specified coordinates.

## Signature

```csharp
void ShowMagnifyingGlass(System.Double Ptx, System.Double Pty, System.Double Ptz, System.Double ZoomFactor, System.Boolean HideOnClick, System.Boolean FollowMouse)
```

## Parameters

- `Ptx` (System.Double): x coordinate
- `Pty` (System.Double): y coordinate
- `Ptz` (System.Double): z coordinate
- `ZoomFactor` (System.Double): Zoom factor
- `HideOnClick` (System.Boolean): True to hide the Magnifying Glass tool when the mouse is right-clicked, false to not
- `FollowMouse` (System.Boolean): True to have the Magnifying Glass tool follow the pointer, false to not

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of IModelView.ShowMagnifyingGlass](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IModelView~ShowMagnifyingGlass.html)

## See Also

- `IModelView.HideMagnifyingGlass`
- `IModelView.MoveMagnifyingGlass`
