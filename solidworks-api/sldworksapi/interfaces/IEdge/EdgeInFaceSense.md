---
type: method
interface: IEdge
member: EdgeInFaceSense
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents, geometry]
---

# IEdge.EdgeInFaceSense

Checks whether the edge and the loop lying on the specified face have the same direction (sense).

## Signature

```csharp
System.Boolean EdgeInFaceSense(System.Object Facedisp)
```

## Parameters

- `Facedisp` (System.Object): Face that the edge is on

## Return Value

True for the same direction, false for the opposite direction

## Remarks

If this edge does not belong to the specified face, then this method can cause unpredictable
results.

## See Also

- `IEdge.IEdgeInFaceSense2`
