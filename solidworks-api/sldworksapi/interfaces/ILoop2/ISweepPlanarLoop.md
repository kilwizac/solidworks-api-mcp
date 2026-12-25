---
type: method
interface: ILoop2
member: ISweepPlanarLoop
returns: Body2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# ILoop2.ISweepPlanarLoop

Creates a temporary body by sweeping a planar loop along a vector.

## Signature

```csharp
Body2 ISweepPlanarLoop(System.Double X, System.Double Y, System.Double Z, System.Double DraftAngle, ref Face2 StopFacesOut)
```

## Parameters

- `X` (System.Double): X component of the sweep vector
- `Y` (System.Double): Y component of the sweep vector
- `Z` (System.Double): Z component of the sweep vector
- `DraftAngle` (System.Double): Draft angle for the faces on the side of this swept body
- `StopFacesOut` (Face2): Array of two stop faces

## Return Value

New swept body

## Remarks

This method requires simplification of the imported body.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoop2.SweepPlanarLoop`
