---
type: method
interface: ICoEdge
member: IGetCurve
returns: Curve
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# ICoEdge.IGetCurve

Gets the underlying curve of this coedge if the coedge is a result of imprecisely sewing two surfaces together.

## Signature

```csharp
Curve IGetCurve()
```

## Return Value

Pointer to the curve that is attached to this coedge (see Remarks)

## Remarks

This method may return NULL if no geometry is attached to the coedge. The edge may still be accurate, and you can obtain the geometry from the edge using:
- ICoEdge::IGetEdge
- IEdge::IGetCurve

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ICoEdge.GetCurve`
