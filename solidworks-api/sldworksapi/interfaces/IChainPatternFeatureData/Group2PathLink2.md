---
type: property
interface: IChainPatternFeatureData
member: Group2PathLink2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
readonly: false
---

# IChainPatternFeatureData.Group2PathLink2

Gets or sets Path Link 2 in Chain Group 2 in this chain pattern feature.

## Signature

```csharp
System.Object Group2PathLink2 {get; set;}
```

## Return Value

Path Link 2 in Chain Group 2:
- Cylindrical face,
- Circular or linear edge,
- Sketch point,
- Vertex, or
- Reference axis

## Remarks

This property is only available for connected linkage chain patterns.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IChainPatternFeatureData.Group2FlipPlane`
- `IChainPatternFeatureData.Group2PathLink1`
- `IChainPatternFeatureData.Group2PathPlane`
- `IChainPatternFeatureData.Group2PatternComponent`
- `IChainPatternFeatureData.ClearGroup2Selections`
