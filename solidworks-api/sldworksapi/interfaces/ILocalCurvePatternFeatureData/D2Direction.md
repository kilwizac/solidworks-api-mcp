---
type: property
interface: ILocalCurvePatternFeatureData
member: D2Direction
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
readonly: false
---

# ILocalCurvePatternFeatureData.D2Direction

Gets or sets Direction 2 using the selected curve, edge, sketch, or sketch entity for this bidirectional curve-driven component pattern feature.

## Signature

```csharp
System.Object D2Direction {get; set;}
```

## Return Value

Curve, edge, sketch, or sketch entity for Direction 2

## Remarks

You must pre-select the direction entity using selection Mark = 1 before creating the feature definition. Use this property only when editing the pattern feature.

ILocalCurvePatternFeatureData::Dir2Specified must be set to true for this property have an effect.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ILocalCurvePatternFeatureData.D2InstanceCount`
- `ILocalCurvePatternFeatureData.D2IsEqualSpaced`
- `ILocalCurvePatternFeatureData.D2PatternSeedOnly`
- `ILocalCurvePatternFeatureData.D2ReverseDirection`
- `ILocalCurvePatternFeatureData.D2Spacing`
- `ILocalCurvePatternFeatureData.D1Direction`
