---
type: property
interface: ITessellation
member: CurveChordAngleTolerance
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
readonly: false
---

# ITessellation.CurveChordAngleTolerance

Gets or sets the maximum angle, in radians, that is allowed between a chord and its originating curve.

## Signature

```csharp
System.Double CurveChordAngleTolerance {get; set;}
```

## Return Value

Value for the curve chord angle tolerance

## Remarks

This angle is calculated as the sum of the two angles between a chord and the curve tangents, measured at the chord ends.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0
