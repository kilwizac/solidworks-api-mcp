---
type: property
interface: ILocalCurvePatternFeatureData
member: D2Spacing
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
readonly: false
---

# ILocalCurvePatternFeatureData.D2Spacing

Gets or sets the distance between pattern instances in Direction 2 in this bidirectional curve-driven component pattern feature.

## Signature

```csharp
System.Double D2Spacing {get; set;}
```

## Return Value

Distance between pattern instances in Direction 2 (see Remarks)

## Remarks

ILocalCurvePatternFeatureData::Dir2Specified must be set to true for this property have an effect. To set the spacing between pattern instances, set ILocalCurvePatternFeatureData::D2IsEqualSpaced to false.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ILocalCurvePatternFeatureData.D2Direction`
- `ILocalCurvePatternFeatureData.D2InstanceCount`
- `ILocalCurvePatternFeatureData.D2PatternSeedOnly`
- `ILocalCurvePatternFeatureData.D2ReverseDirection`
- `ILocalCurvePatternFeatureData.D1Spacing`
