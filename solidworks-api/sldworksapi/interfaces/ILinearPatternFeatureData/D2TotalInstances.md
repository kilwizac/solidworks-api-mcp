---
type: property
interface: ILinearPatternFeatureData
member: D2TotalInstances
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.D2TotalInstances

Gets or sets the total number of pattern instances in Direction 2 in this bidirectional linear pattern feature.

## Signature

```csharp
System.Int32 D2TotalInstances {get; set;}
```

## Return Value

Total number of pattern instances in Direction 2

## Remarks

You can set this property when ILinearPatternFeatureData::D2EndCondition is set to:
- swPatternEndCondition_e.swPatternEndCondition_SpacingAndInstances

- or -

- swPatternEndCondition_e.swPatternEndCondition_UpToReference and ILinearPatternFeatureData::D2EndUseSpacing is set to false.

For more information, see the Linear Patterns and the Linear Pattern PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2001 SP0 and later

## Examples

- [ILinearPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILinearPatternFeatureData.html)
- [Get Linear Pattern Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Linear_Pattern_Feature_Data_Example_CSharp.htm)
- [Get Linear Pattern Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Linear_Pattern_Feature_Data_Example_VBNET.htm)
- [Get Linear Pattern Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Linear_Pattern_Feature_Data_Example_VB.htm)

## See Also

- `ILinearPatternFeatureData.GetD2AxisType`
- `ILinearPatternFeatureData.IsDirection2Specified`
- `ILinearPatternFeatureData.D2Axis`
- `ILinearPatternFeatureData.D2PatternSeedOnly`
- `ILinearPatternFeatureData.D2ReverseDirection`
- `ILinearPatternFeatureData.D2Spacing`
