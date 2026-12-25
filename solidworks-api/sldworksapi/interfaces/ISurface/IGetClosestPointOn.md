---
type: method
interface: ISurface
member: IGetClosestPointOn
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# ISurface.IGetClosestPointOn

Uses the X,Y,Z input point to determine the closest point on the surface.

## Signature

```csharp
System.Double IGetClosestPointOn(System.Double X, System.Double Y, System.Double Z)
```

## Parameters

- `X` (System.Double): x coordinate of the approximate position on the surface
- `Y` (System.Double): y coordinate of the approximate position on the surface
- `Z` (System.Double): z coordinate of the approximate position on the surface

## Return Value

- in-process, unmanaged C++: Pointer to an array of 5 doubles containing the (x,y,z) coordinates and the (u,v) parameters of the point on the surface

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `ISurface.GetClosestPointOn`
- `ISurface.GetProjectedPointOn`
