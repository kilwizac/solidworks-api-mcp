---
type: property
interface: ILocalCircularPatternFeatureData
member: TotalInstances2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
readonly: false
---

# ILocalCircularPatternFeatureData.TotalInstances2

Gets or sets the total number of pattern instances in Direction 2 of this bidirectional circular component pattern feature.

## Signature

```csharp
System.Int32 TotalInstances2 {get; set;}
```

## Return Value

Total number of pattern instances in Direction 2

## Remarks

This property is only available when:
- ILocalCircularPatternFeatureData::Direction2 is true, and
- ILocalCircularPatternFeatureData::Symmetric is false.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `ILocalCircularPatternFeatureData.TotalInstances`
- `ILocalCircularPatternFeatureData.EqualSpacing2`
- `ILocalCircularPatternFeatureData.Spacing2`
