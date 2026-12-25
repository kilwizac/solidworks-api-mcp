---
type: property
interface: IChainPatternFeatureData
member: Group2PathPlane
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IChainPatternFeatureData.Group2PathPlane

Gets or sets the position of the pattern component relative to the path in Chain Group 2 in this chain pattern feature.

## Signature

```csharp
System.Object Group2PathPlane {get; set;}
```

## Return Value

Component plane or planar face

## Remarks

This property is only available for connected linkage chain patterns.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IChainPatternFeatureData.Group2FlipPlane`
- `IChainPatternFeatureData.Group2PathLink1`
- `IChainPatternFeatureData.Group2PathLink2`
- `IChainPatternFeatureData.ClearGroup2Selections`
