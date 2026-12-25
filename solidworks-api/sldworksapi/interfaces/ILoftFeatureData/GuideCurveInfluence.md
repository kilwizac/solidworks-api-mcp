---
type: property
interface: ILoftFeatureData
member: GuideCurveInfluence
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# ILoftFeatureData.GuideCurveInfluence

Gets or sets the type of guide curve influence for this loft feature.

## Signature

```csharp
System.Int32 GuideCurveInfluence {get; set;}
```

## Return Value

Type of guide curve influence as defined in swGuideCurveInfluence_e

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ILoftFeatureData.GetGuideCurvesCount`
- `ILoftFeatureData.GetGuideCurvesType`
- `ILoftFeatureData.GetGuideTangencyType`
- `ILoftFeatureData.IGetGuideCurves`
- `ILoftFeatureData.IGetGuideCurvesType`
- `ILoftFeatureData.ISetGuideCurves`
- `ILoftFeatureData.SetGuideTangencyType`
- `ILoftFeatureData.GuideCurves`
