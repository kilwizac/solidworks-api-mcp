---
type: method
interface: IModelView
member: GraphicsRedraw
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# IModelView.GraphicsRedraw

Redraws the specified region of or the entire SOLIDWORKS graphics window.

## Signature

```csharp
void GraphicsRedraw(System.Object Rect)
```

## Parameters

- `Rect` (System.Object): Array of four integers or longs indicating the boundary of the region in the SOLIDWORKS graphics window to redraw; if the array is empty, then the entire graphics window is redrawn

## Remarks

This method forces the specified region or the entire SOLIDWORKS graphics window to be updated immediately when called.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Exclude Faces Before Flattening (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Exclude_Faces_Before_Flattening_Example_CSharp.htm)
- [Exclude Faces Before Flattening (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Exclude_Faces_Before_Flattening_Example_VBNET.htm)
- [Exclude Faces Before Flattening (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Exclude_Faces_Before_Flattening_Example_VB.htm)

## See Also

- `IModelDoc2.WindowRedraw`
- `IModelView.DrawHighlightedItems`
- `IModelView.DrawTransparentFeatureTree`
- `IModelView.SuppressWaitCursorDuringRedraw`
- `IModelView.IGraphicsRedraw`
