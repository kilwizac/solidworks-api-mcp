---
type: method
interface: IChainPatternFeatureData
member: SetEqualSpacing
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
---

# IChainPatternFeatureData.SetEqualSpacing

Sets equal spacing between each chain pattern instance in this chain pattern feature.

## Signature

```csharp
System.Boolean SetEqualSpacing()
```

## Return Value

True if equal spacing is set between each chain pattern instance, false if not

## Remarks

This method is only available for distance and distance linkage chain patterns when IChainPatternFeatureData::FillPath is false.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IChainPatternFeatureData.InstanceCount`
