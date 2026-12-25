---
type: method
interface: IBoundaryBossFeatureData
member: SetTangentDirectionReversed
returns: void
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
---

# IBoundaryBossFeatureData.SetTangentDirectionReversed

Sets whether the direction of adjacent tangent faces is flipped for the specified curve in the specified direction in this boundary feature.

## Signature

```csharp
void SetTangentDirectionReversed(System.Int32 Direction, System.Int32 GuideIndex, System.Boolean Flip)
```

## Parameters

- `Direction` (System.Int32): Direction as defined in swBoundaryBossDirection_e
- `GuideIndex` (System.Int32): Index of the curve (see Remarks)
- `Flip` (System.Boolean): True to flip the direction of adjacent tangent faces, false to not

## Remarks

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
- `IBoundaryBossFeatureData.SetTangentApplyToAll`
- `IBoundaryBossFeatureData.SetTangentInfluence`
- `IBoundaryBossFeatureData.SetTangentLength`
- `IBoundaryBossFeatureData.MergeTangentFaces`
