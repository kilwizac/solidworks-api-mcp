---
type: method
interface: IBoundaryBossFeatureData
member: SetTangentApplyToAll
returns: void
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
---

# IBoundaryBossFeatureData.SetTangentApplyToAll

Sets whether to display one handle that controls all constraints for the entire profile for the specified curve in the specified direction in this boundary feature.

## Signature

```csharp
void SetTangentApplyToAll(System.Int32 Direction, System.Int32 GuideIndex, System.Boolean Apply)
```

## Parameters

- `Direction` (System.Int32): Direction as defined in swBoundaryBossDirection_e
- `GuideIndex` (System.Int32): Index of the curve (see Remarks)
- `Apply` (System.Boolean): True to display one handle that controls all constraints for the entire profile, false to display multiple handles that permit individual segment control

## Remarks

This method is only available for a single-direction boundary feature.

Call IBoundaryBossFeatureData::GetCurvesCount to get a valid range of values for GuideIndex.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.GetGuideTangencyType`
- `IBoundaryBossFeatureData.GetTangentApplyToAll`
- `IBoundaryBossFeatureData.GetTangentDirectionReversed`
- `IBoundaryBossFeatureData.GetTangentInfluence`
- `IBoundaryBossFeatureData.GetTangentLength`
- `IBoundaryBossFeatureData.SetGuideTangencyType`
- `IBoundaryBossFeatureData.SetTangentDirectionReversed`
- `IBoundaryBossFeatureData.SetTangentInfluence`
- `IBoundaryBossFeatureData.SetTangentLength`
- `IBoundaryBossFeatureData.MergeTangentFaces`
