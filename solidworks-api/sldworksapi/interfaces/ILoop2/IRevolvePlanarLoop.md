---
type: method
interface: ILoop2
member: IRevolvePlanarLoop
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# ILoop2.IRevolvePlanarLoop

Creates a body by revolving a planar loop around an axis.

## Signature

```csharp
Body2 IRevolvePlanarLoop(System.Double X, System.Double Y, System.Double Z, System.Double Axisx, System.Double Axisy, System.Double Axisz, System.Double RevAngle, ref Face2 StopFacesOut)
```

The help page gives `StopFacesOut` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `X` (System.Double): x coordinate of the axis point
- `Y` (System.Double): y coordinate of the axis point
- `Z` (System.Double): z coordinate of the axis point
- `Axisx` (System.Double): Direction along x
- `Axisy` (System.Double): Direction along y
- `Axisz` (System.Double): Direction along z
- `RevAngle` (System.Double): Angle of revolution in radians
- `StopFacesOut` (Face2): Array of two stop faces

## Return Value

New body

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoop2.RevolvePlanarLoop`
