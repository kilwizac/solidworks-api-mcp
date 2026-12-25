---
type: method
interface: IView
member: SetDisplayTangentEdges2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings, geometry, ui]
---

# IView.SetDisplayTangentEdges2

Sets the tangent edge display mode of the drawing view.

## Signature

```csharp
void SetDisplayTangentEdges2(System.Int32 DisplayIn)
```

## Parameters

- `DisplayIn` (System.Int32): Tangent edge display mode as defined in swDisplayTangentEdges_e

## Remarks

Tangent edges are the transition lines between, for example, a blend and a face.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IView.GetDisplayTangentEdges2`
- `IView.GetDisplayEdgesInShadedMode`
- `IView.GetDisplayMode2`
- `IView.GetUseParentDisplayMode`
- `IView.UpdateViewDisplayGeometry`
