---
type: method
interface: IEdge
member: IEdgeInFaceSense2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IEdge.IEdgeInFaceSense2

Checks whether the edge and the loop lying on the specified face have the same direction (sense).

## Signature

```csharp
System.Boolean IEdgeInFaceSense2(Face2 Facedisp)
```

## Parameters

- `Facedisp` (Face2): Pointer to the face that the edge is on

## Return Value

True for same direction as the loop, false for opposite

## Remarks

If this edge does not belong to the face that is passed as an argument, unpredictable results can occur.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IEdge.EdgeInFaceSense`
