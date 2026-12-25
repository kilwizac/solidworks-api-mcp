---
type: method
interface: IBoundaryBossFeatureData
member: GetTangentDirectionReversed
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
---

# IBoundaryBossFeatureData.GetTangentDirectionReversed

Gets whether the direction of adjacent tangent faces is flipped for the specified curve in the specified direction in this boundary feature.

## Signature

```csharp
System.Boolean GetTangentDirectionReversed(System.Int32 Direction, System.Int32 GuideIndex)
```

## Parameters

- `Direction` (System.Int32): Direction as defined in swBoundaryBossDirection_e
- `GuideIndex` (System.Int32): Index of the curve (see Remarks)

## Return Value

True if the direction of adjacent tangent faces is flipped, false if not

## Remarks

Call IBoundaryBossFeatureData::GetCurvesCount to get a valid range of values for GuideIndex.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.GetGuideTangencyType`
- `IBoundaryBossFeatureData.GetTangentApplyToAll`
- `IBoundaryBossFeatureData.GetTangentInfluence`
- `IBoundaryBossFeatureData.GetTangentLength`
- `IBoundaryBossFeatureData.SetGuideTangencyType`
- `IBoundaryBossFeatureData.SetTangentApplyToAll`
- `IBoundaryBossFeatureData.SetTangentDirectionReversed`
- `IBoundaryBossFeatureData.SetTangentInfluence`
- `IBoundaryBossFeatureData.SetTangentLength`
- `IBoundaryBossFeatureData.MergeTangentFaces`
