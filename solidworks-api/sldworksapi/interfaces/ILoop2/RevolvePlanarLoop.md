---
type: method
interface: ILoop2
member: RevolvePlanarLoop
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# ILoop2.RevolvePlanarLoop

Creates a body by revolving a planar loop around an axis.

## Signature

```csharp
System.Object RevolvePlanarLoop(System.Double X, System.Double Y, System.Double Z, System.Double Axisx, System.Double Axisy, System.Double Axisz, System.Double RevAngle)
```

## Parameters

- `X` (System.Double): x coordinate of the axis point
- `Y` (System.Double): y coordinate of the axis point
- `Z` (System.Double): z coordinate of the axis point
- `Axisx` (System.Double): Direction along x
- `Axisy` (System.Double): Direction along y
- `Axisz` (System.Double): Direction along z
- `RevAngle` (System.Double): Angle of revolution in radians

## Return Value

Array containing new body (element 1) and two stop faces (elements 2 and 3)

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoop2.IRevolvePlanarLoop`
