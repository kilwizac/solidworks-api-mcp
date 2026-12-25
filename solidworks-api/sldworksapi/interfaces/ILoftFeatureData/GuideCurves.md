---
type: property
interface: ILoftFeatureData
member: GuideCurves
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ILoftFeatureData.GuideCurves

Gets and sets the guide curves for this loft feature.

## Signature

```csharp
System.Object GuideCurves {get; set;}
```

## Return Value

Array of features of guide curves

## Remarks

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get Guide Curves in Loft Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Guide_Curves_in_Loft_Feature_Example_CSharp.htm)
- [Get Guide Curves in Loft Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Guide_Curves_in_Loft_Feature_Example_VBNET.htm)
- [Get Guide Curves in Loft Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Guide_Curves_in_Loft_Feature_Example_VB.htm)

## See Also

- `ILoftFeatureData.GetGuideCurvesCount`
- `ILoftFeatureData.GetGuideCurvesType`
- `ILoftFeatureData.GetGuideTangencyType`
- `ILoftFeatureData.IGetGuideCurves`
- `ILoftFeatureData.IGetGuideCurvesType`
- `ILoftFeatureData.ISetGuideCurves`
- `ILoftFeatureData.SetGuideTangencyType`
- `ILoftFeatureData.GuideCurveInfluence`
