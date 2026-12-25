---
type: property
interface: ILocalCurvePatternFeatureData
member: D2IsEqualSpaced
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
readonly: false
---

# ILocalCurvePatternFeatureData.D2IsEqualSpaced

Gets or sets whether to use equal spacing between instances of the pattern in Direction 2 for this bidirectional curve-driven component pattern feature.

## Signature

```csharp
System.Boolean D2IsEqualSpaced {get; set;}
```

## Return Value

True to use equal spacing in Direction 2, false to use the value set by ILocalCurvePatternFeatureData::D2Spacing

## Remarks

ILocalCurvePatternFeatureData::Dir2Specified must be set to true for this property have an effect.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ILocalCurvePatternFeatureData.D2Direction`
- `ILocalCurvePatternFeatureData.D2InstanceCount`
- `ILocalCurvePatternFeatureData.D2PatternSeedOnly`
- `ILocalCurvePatternFeatureData.D2ReverseDirection`
- `ILocalCurvePatternFeatureData.D1IsEqualSpaced`
