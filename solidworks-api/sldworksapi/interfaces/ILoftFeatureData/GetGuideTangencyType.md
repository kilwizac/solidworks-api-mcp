---
type: method
interface: ILoftFeatureData
member: GetGuideTangencyType
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ILoftFeatureData.GetGuideTangencyType

Gets the tangency type of the guide curve (i.e., controls the tangency where the loft meets the guide curves) for this loft feature.

## Signature

```csharp
System.Int16 GetGuideTangencyType(System.Int16 GuideIndex)
```

## Parameters

- `GuideIndex` (System.Int16): Index of the guide tangency type

## Return Value

Tangency type of the guide curve as defined in swTangencyType_e

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoftFeatureData.SetGuideTangencyType`
- `ILoftFeatureData.GetGuideCurvesCount`
- `ILoftFeatureData.GetGuideCurvesType`
- `ILoftFeatureData.IGetGuideCurves`
- `ILoftFeatureData.IGetGuideCurvesType`
- `ILoftFeatureData.ISetGuideCurves`
- `ILoftFeatureData.GuideCurves`
- `ILoftFeatureData.GuideCurveInfluence`
- `ILoftFeatureData.EndConstraintApplyToAll`
- `ILoftFeatureData.EndConstraintDraftAngle`
- `ILoftFeatureData.EndConstraintDraftAngleDirection`
- `ILoftFeatureData.EndTangencyType`
- `ILoftFeatureData.EndTangentLength`
- `ILoftFeatureData.MaintainTangency`
- `ILoftFeatureData.StartConstraintApplyToAll`
- `ILoftFeatureData.StartConstraintDraftAngle`
- `ILoftFeatureData.StartConstraintDraftAngleDirection`
- `ILoftFeatureData.StartTangencyType`
- `ILoftFeatureData.StartTangentLength`
