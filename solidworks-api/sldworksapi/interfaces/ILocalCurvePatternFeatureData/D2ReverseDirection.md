---
type: property
interface: ILocalCurvePatternFeatureData
member: D2ReverseDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
readonly: false
---

# ILocalCurvePatternFeatureData.D2ReverseDirection

Gets or sets whether to reverse the direction of Direction 2 in this bidirectional curve-driven component pattern feature.

## Signature

```csharp
System.Boolean D2ReverseDirection {get; set;}
```

## Return Value

True to reverse the direction of Direction 2, false to not

## Remarks

ILocalCurvePatternFeatureData::Dir2Specified must be set to true for this property have an effect.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ILocalCurvePatternFeatureData.D2Direction`
- `ILocalCurvePatternFeatureData.D2InstanceCount`
- `ILocalCurvePatternFeatureData.D2IsEqualSpaced`
- `ILocalCurvePatternFeatureData.D2PatternSeedOnly`
- `ILocalCurvePatternFeatureData.D2Spacing`
- `ILocalCurvePatternFeatureData.D1ReverseDirection`
