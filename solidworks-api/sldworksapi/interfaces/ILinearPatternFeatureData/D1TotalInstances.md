---
type: property
interface: ILinearPatternFeatureData
member: D1TotalInstances
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.D1TotalInstances

Gets or sets the total number of pattern instances in Direction 1 for this linear pattern feature.

## Signature

```csharp
System.Int32 D1TotalInstances {get; set;}
```

## Return Value

Total number of pattern instances in Direction 1

## Remarks

You can set this property when ILinearPatternFeatureData::D1EndCondition is set to:
- swPatternEndCondition_e.swPatternEndCondition_SpacingAndInstances

- or -

- swPatternEndCondition_e.swPatternEndCondition_UpToReference and ILinearPatternFeatureData::D1EndUseSpacing is set to false.

For more information, see the Linear Patterns and the Linear Pattern PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2001 SP0 and later

## Examples

- [ILinearPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILinearPatternFeatureData.html)
- [Get Linear Pattern Feature Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Linear_Pattern_Feature_Data_Example_CSharp.htm)
- [Get Linear Pattern Feature Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Linear_Pattern_Feature_Data_Example_VBNET.htm)
- [Get Linear Pattern Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Linear_Pattern_Feature_Data_Example_VB.htm)

## See Also

- `ILinearPatternFeatureData.GetD1AxisType`
- `ILinearPatternFeatureData.D1Axis`
- `ILinearPatternFeatureData.D1ReverseDirection`
- `ILinearPatternFeatureData.D1Spacing`
