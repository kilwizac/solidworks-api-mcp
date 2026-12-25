---
type: property
interface: ILocalCircularPatternFeatureData
member: Spacing2
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
readonly: false
---

# ILocalCircularPatternFeatureData.Spacing2

Gets or sets the spacing between pattern instances in Direction 2 of this bidirectional circular component pattern feature.

## Signature

```csharp
System.Double Spacing2 {get; set;}
```

## Return Value

Distance in radians between pattern instances in Direction 2

## Remarks

This property is only available when:
- ILocalCircularPatternFeatureData::Direction2 is true, and
- ILocalCircularPatternFeatureData::Symmetric is false.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `ILocalCircularPatternFeatureData.Spacing`
- `ILocalCircularPatternFeatureData.EqualSpacing2`
- `ILocalCircularPatternFeatureData.TotalInstances2`
