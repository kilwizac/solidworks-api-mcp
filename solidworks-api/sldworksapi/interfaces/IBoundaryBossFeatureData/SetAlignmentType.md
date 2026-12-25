---
type: method
interface: IBoundaryBossFeatureData
member: SetAlignmentType
returns: void
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
---

# IBoundaryBossFeatureData.SetAlignmentType

Sets the type of alignment for the specified curve in the specified direction for this boundary feature.

## Signature

```csharp
void SetAlignmentType(System.Int32 Direction, System.Int32 GuideIndex, System.Int32 AlignmentType)
```

## Parameters

- `Direction` (System.Int32): Direction as defined in swBoundaryBossDirection_e
- `GuideIndex` (System.Int32): Index of the curve (see Remarks)
- `AlignmentType` (System.Int32): Type of alignment as defined in swBoundaryBossAlignment_e

## Remarks

This method is only available for a single-direction boundary feature.

You must use the appropriate combination of tangents and alignments.

| Type of tangency as defined in swBoundaryBossTangencyType_e | Type of alignment as defined in swBoundaryBossAlignment_e |
|---|---|
| swBoundaryBossTangency_DirectionVector; or -; swBoundaryBossTangency_NormalToProfile | swAlignWithNextSection; swAlignWithSectionNormal |
| swBoundaryBossTangency_TangencyToFace; -or -; swBoundaryBossTangency_CurvatureToFace | swAlignWithNextSection; swAlignWithSectionNormal; swAlignWithIsoParameter; swAlignWithOtherGeometry |

Call IBoundaryBossFeatureData::GetCurvesCount to get a valid range of values for GuideIndex.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.GetAlignmentType`
