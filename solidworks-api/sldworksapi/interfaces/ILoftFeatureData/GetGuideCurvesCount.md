---
type: method
interface: ILoftFeatureData
member: GetGuideCurvesCount
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ILoftFeatureData.GetGuideCurvesCount

Gets the number of guide curves for this loft feature.

## Signature

```csharp
System.Int16 GetGuideCurvesCount()
```

## Return Value

Number of guide curves

## Remarks

Call this method before calling ILoftFeatureData::IGetGuideCurves to determine the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Guide Curves in Loft Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Guide_Curves_in_Loft_Feature_Example_CSharp.htm)
- [Get Guide Curves in Loft Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Guide_Curves_in_Loft_Feature_Example_VBNET.htm)
- [Get Guide Curves in Loft Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Guide_Curves_in_Loft_Feature_Example_VB.htm)

## See Also

- `ILoftFeatureData.GetGuideCurvesType`
- `ILoftFeatureData.IGetGuideCurvesType`
- `ILoftFeatureData.ISetGuideCurves`
- `ILoftFeatureData.GuideCurveInfluence`
- `ILoftFeatureData.GuideCurves`
- `ILoftFeatureData.GetGuideTangencyType`
- `ILoftFeatureData.SetGuideTangencyType`
