---
type: method
interface: IFace2
member: GetClosestPointOn
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
---

# IFace2.GetClosestPointOn

Uses the X,Y,Z input point to determine the closest point on the face.

## Signature

```csharp
System.Object GetClosestPointOn(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): X value of the input point
- `Y` (System.Double): Y value of the input point
- `Z` (System.Double): Z value of the input point

## Return Value

Array of five doubles representing the X,Y,Z point on the face followed by the U, V parameter on the face that is closest to the input point

## Remarks

This method returns only one point, regardless of how many points achieve the minimum distance.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Calculate Closest Distance Between Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Calculate_Closest_Distance_Between_Faces_Example_VB.htm)

## See Also

- `IFace2.IGetClosestPointOn`
- `ICurve.GetClosestPointOn`
- `ICurve.IGetClosestPointOn`
- `IEdge.GetClosestPointOn`
- `IEdge.IGetClosestPointOn`
- `IFace2.GetProjectedPointOn`
- `ISurface.GetClosestPointOn`
- `ISurface.IGetClosestPointOn`
- `IVertex.GetClosestPointOn`
- `IVertex.IGetClosestPointOn`
