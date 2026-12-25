---
type: property
interface: ILocalCurvePatternFeatureData
member: D2InstanceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
readonly: false
---

# ILocalCurvePatternFeatureData.D2InstanceCount

Gets or sets the number of instances of the seed component in Direction 2 in this bidirectional curve-driven component pattern feature.

## Signature

```csharp
System.Int32 D2InstanceCount {get; set;}
```

## Return Value

Number of instances of the seed component in Direction 2

## Remarks

ILocalCurvePatternFeatureData::Dir2Specified must be set to true for this property have an effect.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ILocalCurvePatternFeatureData.D2Direction`
- `ILocalCurvePatternFeatureData.D2IsEqualSpaced`
- `ILocalCurvePatternFeatureData.D2PatternSeedOnly`
- `ILocalCurvePatternFeatureData.D2ReverseDirection`
- `ILocalCurvePatternFeatureData.D2Spacing`
- `ILocalCurvePatternFeatureData.D1InstanceCount`
