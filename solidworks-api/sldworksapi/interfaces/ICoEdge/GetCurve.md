---
type: method
interface: ICoEdge
member: GetCurve
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents, geometry]
---

# ICoEdge.GetCurve

Gets the underlying curve of this coedge if the coedge is a result of imprecisely sewing two surfaces together.

## Signature

```csharp
System.Object GetCurve()
```

## Return Value

Curve that is attached to this coedge (see Remarks)

## Remarks

This method may return Nothing if no geometry is attached to the coedge. The edge may still be accurate, and you can obtain the geometry from the edge using:
- ICoEdge::GetEdge
- IEdge::GetCurve

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ICoEdge.IGetCurve`
