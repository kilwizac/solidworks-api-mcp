---
type: property
interface: ILinearPatternFeatureData
member: D2ReverseDirection
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.D2ReverseDirection

Gets whether to reverse Direction 2 in this bidirectional linear pattern feature.

## Signature

```csharp
System.Boolean D2ReverseDirection {get; set;}
```

## Return Value

True to reverse Direction 2, false to not

## Remarks

This property is valid only if ILinearPatternFeatureData::D2EndCondition is set to swPatternEndCondition_e.swPatternEndCondition_SpacingAndInstances.

## Availability

SOLIDWORKS 2001 SP0 and later

## Examples

- [ILinearPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILinearPatternFeatureData.html)

## See Also

- `ILinearPatternFeatureData.GetD2AxisType`
- `ILinearPatternFeatureData.IsDirection2Specified`
- `ILinearPatternFeatureData.D2Axis`
- `ILinearPatternFeatureData.D2Spacing`
- `ILinearPatternFeatureData.D2TotalInstances`
