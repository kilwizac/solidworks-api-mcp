---
type: property
interface: IChainPatternFeatureData
member: Group2FlipPlane
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IChainPatternFeatureData.Group2FlipPlane

Gets or sets whether to flip the position plane for Chain Group 2 in this chain pattern feature.

## Signature

```csharp
System.Boolean Group2FlipPlane {get; set;}
```

## Return Value

True to flip the position plane, false to not

## Remarks

This property is only available for connected linkage chain patterns.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IChainPatternFeatureData.Group2PathLink1`
- `IChainPatternFeatureData.Group2PathLink2`
- `IChainPatternFeatureData.Group2PathPlane`
- `IChainPatternFeatureData.Group2PatternComponent`
- `IChainPatternFeatureData.ClearGroup2Selections`
