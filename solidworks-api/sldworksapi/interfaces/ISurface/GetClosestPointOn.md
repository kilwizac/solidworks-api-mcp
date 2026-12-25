---
type: method
interface: ISurface
member: GetClosestPointOn
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# ISurface.GetClosestPointOn

Uses the X,Y,Z input point to determine the closest point on the surface.

## Signature

```csharp
System.Object GetClosestPointOn(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): x coordinate of the approximate position on the surface
- `Y` (System.Double): y coordinate of the approximate position on the surface
- `Z` (System.Double): z coordinate of the approximate position on the surface

## Return Value

Array of 5 doubles containing the (x,y,z) coordinates and the (u,v) parameters of the point on the surface

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Create Imported Surface Body from Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Imported_Surface_Body_from_Sketch_Example_CSharp.htm)
- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)
- [Evaluate Points on Surface (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Evaluate_Points_on_Surface_Example_VB.htm)

## See Also

- `ISurface.IGetClosestPointOn`
- `ISurface.GetProjectedPointOn`
