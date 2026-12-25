---
type: method
interface: IVertex
member: IGetAdjacentFaces
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2004 SP2
categories: [documents, geometry]
---

# IVertex.IGetAdjacentFaces

Gets the faces adjacent to this vertex.

## Signature

```csharp
Face2 IGetAdjacentFaces(System.Int32 NFaceCount)
```

## Parameters

- `NFaceCount` (System.Int32): Number of adjacent faces

## Return Value

- in-process, unmanaged C++: Pointer to an array of faces adjacent to this vertex

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IVertex::IGetAdjacentFacesCount to get the number of faces adjacent to this vertex.

## Availability

SOLIDWORKS 2004 SP2, Revision Number 12.2

## See Also

- `IVertex.GetAdjacentFaces`
