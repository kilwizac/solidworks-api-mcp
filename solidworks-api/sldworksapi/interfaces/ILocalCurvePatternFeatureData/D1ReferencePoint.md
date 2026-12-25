---
type: property
interface: ILocalCurvePatternFeatureData
member: D1ReferencePoint
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
readonly: false
---

# ILocalCurvePatternFeatureData.D1ReferencePoint

Gets or sets the reference point for Direction 1 for this curve-driven component pattern feature.

## Signature

```csharp
System.Int32 D1ReferencePoint {get; set;}
```

## Return Value

Reference point in Direction 1 as defined in swLocalCurvePatternReferencePoint_e

## Remarks

See Accessing Selections that Define Features for additional details on using this property.

For more information, see the Curve Driven Component Pattern topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ILocalCurvePatternFeatureData.D1AlignmentMethod`
- `ILocalCurvePatternFeatureData.D1CurveMethod`
- `ILocalCurvePatternFeatureData.D1Direction`
- `ILocalCurvePatternFeatureData.D1InstanceCount`
- `ILocalCurvePatternFeatureData.D1IsEqualSpaced`
- `ILocalCurvePatternFeatureData.D1ReverseDirection`
- `ILocalCurvePatternFeatureData.D1Spacing`
