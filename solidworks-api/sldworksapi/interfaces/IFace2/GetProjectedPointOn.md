---
type: method
interface: IFace2
member: GetProjectedPointOn
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, geometry]
---

# IFace2.GetProjectedPointOn

Gets the point where the input point is projected on to this face.

## Signature

```csharp
MathPoint GetProjectedPointOn(MathPoint Point, MathVector Direction)
```

## Parameters

- `Point` (MathPoint): Point to project
- `Direction` (MathVector): Direction to project the point

## Return Value

Point where the input point is projected on to the face

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Projected Point (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Projected_Point_Example_VB.htm)

## See Also

- `IFace2.GetClosestPointOn`
- `IFace2.IGetClosestPointOn`
