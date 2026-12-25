---
type: method
interface: IBoundaryBossFeatureData
member: SetTangentInfluence
returns: void
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
---

# IBoundaryBossFeatureData.SetTangentInfluence

Sets the curve influence toward the next curve for the specified curve in the specified direction in this boundary feature.

## Signature

```csharp
void SetTangentInfluence(System.Int32 Direction, System.Int32 GuideIndex, System.Double Influence)
```

## Parameters

- `Direction` (System.Int32): Direction as defined in swBoundaryBossDirection_e
- `GuideIndex` (System.Int32): Index of the curve (see Remarks)
- `Influence` (System.Double): Percentage of curve influence; 0.0 <= value for curve influence <= 1.0

## Remarks

This method is only available if curves in both directions exist and the type of curve influence is:
- swBoundaryBossCurveInfluenceType_e.swBoundaryBossCurve_GlobalInfluence
  - or-
- swBoundaryBossCurveInfluenceType_e.swBoundaryBossCurve_ToNextSharpInfluence

Call IBoundaryBossFeatureData::D1CurveInfluence and IBoundaryBossFeatureData::D2CurveInfluence to determine the type of curve influences in both directions.

This method is not available if the type of tangency is:
- swBoundaryBossTangencyType_e.swBoundaryBossTangency_None
  - or -
- swBoundaryBossTangencyType_e.swBoundaryBossTangency_Default

Call IBoundaryBossFeatureData::GetGuideTangencyType to determine the type of tangency.

To get a valid range of values for GuideIndex, call IBoundaryBossFeatureData::GetCurvesCount.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.GetTangentApplyToAll`
- `IBoundaryBossFeatureData.GetTangentDirectionReversed`
- `IBoundaryBossFeatureData.GetTangentInfluence`
- `IBoundaryBossFeatureData.GetTangentLength`
- `IBoundaryBossFeatureData.SetGuideTangencyType`
- `IBoundaryBossFeatureData.SetTangentApplyToAll`
- `IBoundaryBossFeatureData.SetTangentDirectionReversed`
- `IBoundaryBossFeatureData.SetTangentLength`
- `IBoundaryBossFeatureData.MergeTangentFaces`
