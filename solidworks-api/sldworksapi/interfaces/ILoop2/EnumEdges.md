---
type: method
interface: ILoop2
member: EnumEdges
returns: EnumEdges
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# ILoop2.EnumEdges

Enumerates the edges in a face.

## Signature

```csharp
EnumEdges EnumEdges()
```

## Return Value

Edges enumeration

## Remarks

The edge objects are returned in a CW or CCW manner based on the direction of the ILoop2.

The loop direction is determined as follows: if a loop is viewed along its direction, with the face normal pointing upwards, then the face that owns the loop is to the left. This means that inner loops are CW and outer loops are CCW. To determine if a loop is an outer loop, see ILoop2::IsOuter.

Because an edge is shared by multiple loops, the edge direction may be opposite to the direction of the ILoop2. To check this, use IEdge::EdgeInFaceSense.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoop2.GetEdgeCount`
- `ILoop2.GetEdges`
- `ILoop2.IGetEdges`
