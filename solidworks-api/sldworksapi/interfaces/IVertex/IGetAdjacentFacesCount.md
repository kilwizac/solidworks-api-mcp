---
type: method
interface: IVertex
member: IGetAdjacentFacesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents, geometry]
---

# IVertex.IGetAdjacentFacesCount

Gets the number of faces adjacent to this vertex.

## Signature

```csharp
System.Int32 IGetAdjacentFacesCount()
```

## Return Value

Number of faces adjacent to this vertex

## Remarks

Call this method before calling IVertex::IGetAdjacentFaces.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IVertex.GetAdjacentFaces`
