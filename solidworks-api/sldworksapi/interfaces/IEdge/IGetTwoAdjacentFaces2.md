---
type: method
interface: IEdge
member: IGetTwoAdjacentFaces2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IEdge.IGetTwoAdjacentFaces2

Gets the two faces adjacent to an edge.

## Signature

```csharp
void IGetTwoAdjacentFaces2(out Face2 Face1, out Face2 Face2)
```

## Parameters

- `Face1` (Face2): Pointer to the first adjacent face
- `Face2` (Face2): Pointer to the second adjacent face

## Remarks

This method is designed to be used with body-related edges, not reference curve or reference sketch edges. This method supports both solid and sheet bodies.

| If... | Then the values returned are... |
|---|---|
| Two valid faces exist | Two faces |
| Only one valid face exists | One face and NULL |

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IEdge.GetTwoAdjacentFaces2`
- `IVertex.GetAdjacentFaces`
- `IVertex.IGetAdjacentFaces`
