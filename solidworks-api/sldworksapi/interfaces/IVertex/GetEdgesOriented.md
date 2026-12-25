---
type: method
interface: IVertex
member: GetEdgesOriented
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP2
categories: [documents, geometry]
---

# IVertex.GetEdgesOriented

Gets the enumerated edges and orients them per coedge in the direction corresponding to this vertex.

## Signature

```csharp
System.Object GetEdgesOriented()
```

## Return Value

Array of edges for this vertex

## Remarks

The order of the edges is counter-clockwise.

## Availability

SOLIDWORKS 2004 SP2, Revision Number 12.2

## See Also

- `IVertex.EnumEdgesOriented`
