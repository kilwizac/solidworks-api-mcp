---
type: method
interface: ISurface
member: GetProjectedPointOn
returns: MathPoint
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents]
---

# ISurface.GetProjectedPointOn

Gets the point where the input point is projected on to this surface.

## Signature

```csharp
MathPoint GetProjectedPointOn(MathPoint Point, MathVector Direction)
```

## Parameters

- `Point` (MathPoint): Point to project
- `Direction` (MathVector): Direction to project the point

## Return Value

Point where the input point is projected onto the surface

## Availability

SOLIDWORKS 207 FCS, Revision Number 15.0

## Examples

- [Get Projected Point (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Projected_Point_Example_VB.htm)

## See Also

- `ISurface.GetClosestPointOn`
- `ISurface.IGetClosestPointOn`
