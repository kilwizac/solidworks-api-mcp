---
type: method
interface: IEdge
member: GetTwoAdjacentFaces2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IEdge.GetTwoAdjacentFaces2

Gets the two faces adjacent to an edge.

## Signature

```csharp
System.Object GetTwoAdjacentFaces2()
```

## Return Value

Array containing two adjacent faces

## Remarks

This method is designed to be used with body-related edges, not reference curve or reference sketch edges. This method supports both solid and sheet bodies.

| If... | Then the values returned are... |
|---|---|
| Two valid faces exist | Two faces |
| Only one valid face exists | One face and NULL |

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Angle of Hole Not Normal to a Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Angle_of_Hole_Not_Normal_to_a_Face_Example_VB.htm)

## See Also

- `IEdge.IGetTwoAdjacentFaces2`
- `IVertex.GetAdjacentFaces`
- `IVertex.IGetAdjacentFaces`
