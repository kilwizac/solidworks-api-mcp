---
type: method
interface: ILoop2
member: SweepPlanarLoop
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# ILoop2.SweepPlanarLoop

Creates a temporary body by sweeping a planar loop along a vector.

## Signature

```csharp
System.Object SweepPlanarLoop(System.Double X, System.Double Y, System.Double Z, System.Double DraftAngle)
```

## Parameters

- `X` (System.Double): X component of the sweep vector
- `Y` (System.Double): Y component of the sweep vector
- `Z` (System.Double): Z component of the sweep vector
- `DraftAngle` (System.Double): Draft angle for the faces on the side of this swept body

## Return Value

Array containing new swept body (element 1) and two stop faces (elements 2 and 3)

## Remarks

This method requires simplification of the imported body.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Sweep Planar Loop Along Vector (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Sweep_Planar_Loop_Along_Vector_Example_VB.htm)

## See Also

- `ILoop2.ISweepPlanarLoop`
