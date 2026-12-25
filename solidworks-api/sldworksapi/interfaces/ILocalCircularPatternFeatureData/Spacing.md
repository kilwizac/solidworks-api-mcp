---
type: property
interface: ILocalCircularPatternFeatureData
member: Spacing
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001 SP2
categories: [features]
readonly: false
---

# ILocalCircularPatternFeatureData.Spacing

Gets or sets the distance between pattern instances in Direction 1 for this circular component pattern feature.

## Signature

```csharp
System.Double Spacing {get; set;}
```

## Return Value

Distance in radians between pattern instances in Direction 1

## Remarks

This property is automatically set to 360 if ILocalCircularPatternFeatureData::EqualSpacing is set to true.

## Availability

SOLIDWORKS 2001 SP2, Revision Number 9.2

## See Also

- `ILocalCircularPatternFeatureData.TotalInstances`
- `ILocalCircularPatternFeatureData.Spacing2`
