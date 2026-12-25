---
type: property
interface: ILinearPatternFeatureData
member: D2PatternSeedOnly
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP2
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.D2PatternSeedOnly

Gets or sets whether to create a pattern in Direction 2 using the seed feature only, without replicating the pattern instances of Direction 1, in this bidirectional linear pattern feature.

## Signature

```csharp
System.Boolean D2PatternSeedOnly {get; set;}
```

## Return Value

True to create a pattern in Direction 2 using the seed feature only, false to create a pattern in Direction 2 using the seed feature and all of the instances generated in Direction 1

## Availability

SOLIDWORKS 2001Plus SP2 and later

## Examples

- [ILinearPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILinearPatternFeatureData.html)

## See Also

- `ILinearPatternFeatureData.GetD2AxisType`
- `ILinearPatternFeatureData.IsDirection2Specified`
- `ILinearPatternFeatureData.D2Axis`
- `ILinearPatternFeatureData.D2ReverseDirection`
- `ILinearPatternFeatureData.D2Spacing`
- `ILinearPatternFeatureData.D2TotalInstances`
