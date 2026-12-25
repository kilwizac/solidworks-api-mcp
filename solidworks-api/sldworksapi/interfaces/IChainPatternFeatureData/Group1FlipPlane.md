---
type: property
interface: IChainPatternFeatureData
member: Group1FlipPlane
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IChainPatternFeatureData.Group1FlipPlane

Gets or sets whether to flip the position plane for Chain Group 1 in this chain pattern feature.

## Signature

```csharp
System.Boolean Group1FlipPlane {get; set;}
```

## Return Value

True to flip the position plane, false to not

## Remarks

This property is available for all types of chain patterns.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IChainPatternFeatureData.Group1PathLink1`
- `IChainPatternFeatureData.Group1PathLink2`
- `IChainPatternFeatureData.Group1PathPlane`
- `IChainPatternFeatureData.Group1PatternComponent`
