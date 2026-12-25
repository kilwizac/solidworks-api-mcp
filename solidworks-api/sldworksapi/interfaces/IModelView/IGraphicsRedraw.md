---
type: method
interface: IModelView
member: IGraphicsRedraw
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# IModelView.IGraphicsRedraw

Redraws the specified region of or the entire SOLIDWORKS graphics window.

## Signature

```csharp
void IGraphicsRedraw(ref System.Int32 Rect)
```

## Parameters

- `Rect` (System.Int32): Array of four integers or longs indicating the boundary of the region in the SOLIDWORKS graphics window to redraw; if the array is empty, then the entire graphics window is redrawn

## Remarks

This method forces the specified region or the entire SOLIDWORKS graphics window to be updated immediately when called.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IModelDoc2.WindowRedraw`
- `IModelView.DrawHighlightedItems`
- `IModelView.DrawTransparentFeatureTree`
- `IModelView.GraphicsRedraw`
- `IModelView.SuppressWaitCursorDuringRedraw`
