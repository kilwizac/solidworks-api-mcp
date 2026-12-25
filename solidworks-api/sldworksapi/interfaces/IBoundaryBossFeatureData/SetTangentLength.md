---
type: method
interface: IBoundaryBossFeatureData
member: SetTangentLength
returns: void
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
---

# IBoundaryBossFeatureData.SetTangentLength

Sets the tangent length, which controls the amount of influence for the specified curve in the specified direction in this boundary feature.

## Signature

```csharp
void SetTangentLength(System.Int32 Direction, System.Int32 GuideIndex, System.Double Length)
```

## Parameters

- `Direction` (System.Int32): Direction as defined in swBoundaryBossDirection_e
- `GuideIndex` (System.Int32): Index of the curve (see Remarks)
- `Length` (System.Double): Tangent length

## Remarks

This method is not available when the type of tangency is swBoundaryBossTangencyType_e.swBoundaryBossTangency_None. Call IBoundaryBossFeatureData::GetGuideTangencyType to determine the type of tangency.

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
- `IBoundaryBossFeatureData.SetTangentInfluence`
- `IBoundaryBossFeatureData.MergeResult`
