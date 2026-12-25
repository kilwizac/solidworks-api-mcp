---
type: property
interface: ILocalCurvePatternFeatureData
member: D2PatternSeedOnly
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
readonly: false
---

# ILocalCurvePatternFeatureData.D2PatternSeedOnly

Gets or sets whether to only pattern the seed component in Direction 2 in this bidirectional curve-driven component pattern feature.

## Signature

```csharp
System.Boolean D2PatternSeedOnly {get; set;}
```

## Return Value

True to pattern only the seed component in Direction 2, false to pattern the seed component and all of the pattern instances generated in Direction 1 in Direction 2

## Remarks

ILocalCurvePatternFeatureData::Dir2Specified must be set to true for this property have an effect.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ILocalCurvePatternFeatureData.D2Direction`
- `ILocalCurvePatternFeatureData.D2InstanceCount`
- `ILocalCurvePatternFeatureData.D2IsEqualSpaced`
- `ILocalCurvePatternFeatureData.D2ReverseDirection`
- `ILocalCurvePatternFeatureData.D2Spacing`
