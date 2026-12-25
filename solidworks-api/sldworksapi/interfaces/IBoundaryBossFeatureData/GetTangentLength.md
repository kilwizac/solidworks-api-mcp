---
type: method
interface: IBoundaryBossFeatureData
member: GetTangentLength
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
---

# IBoundaryBossFeatureData.GetTangentLength

Gets the tangent length, which controls the amount of influence for the specified curve in the specified direction in this boundary feature.

## Signature

```csharp
System.Double GetTangentLength(System.Int32 Direction, System.Int32 GuideIndex)
```

## Parameters

- `Direction` (System.Int32): Direction as defined in swBoundaryBossDirection_e
- `GuideIndex` (System.Int32): Index of the curve (see Remarks)

## Return Value

Tangent length

## Remarks

This method is not available when the type of tangency is swBoundaryBossTangencyType_e.swBoundaryBossTangency_None. Call IBoundaryBossFeatureData::GetGuideTangencyType to determine the type of tangency.

To get a valid range of values for GuideIndex, call IBoundaryBossFeatureData::GetCurvesCount.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.GetTangentApplyToAll`
- `IBoundaryBossFeatureData.GetTangentDirectionReversed`
- `IBoundaryBossFeatureData.GetTangentInfluence`
- `IBoundaryBossFeatureData.SetGuideTangencyType`
- `IBoundaryBossFeatureData.SetTangentApplyToAll`
- `IBoundaryBossFeatureData.SetTangentDirectionReversed`
- `IBoundaryBossFeatureData.SetTangentInfluence`
- `IBoundaryBossFeatureData.SetTangentLength`
- `IBoundaryBossFeatureData.MergeTangentFaces`
