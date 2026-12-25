---
type: property
interface: IBoundaryBossFeatureData
member: MergeTangentFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features, geometry]
readonly: false
---

# IBoundaryBossFeatureData.MergeTangentFaces

Gets or sets whether to make the surfaces in the resulting boundary feature tangent if the corresponding boundary segments are tangent.

## Signature

```csharp
System.Boolean MergeTangentFaces {get; set;}
```

## Return Value

True to make the surfaces in the resulting boundary feature tangent if the corresponding boundary segments are tangent, false to not

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IBoundaryBossFeatureData.MergeResult`
- `IBoundaryBossFeatureData.GetGuideTangencyType`
- `IBoundaryBossFeatureData.GetTangentApplyToAll`
- `IBoundaryBossFeatureData.GetTangentDirectionReversed`
- `IBoundaryBossFeatureData.GetTangentInfluence`
- `IBoundaryBossFeatureData.GetTangentLength`
- `IBoundaryBossFeatureData.SetGuideTangencyType`
- `IBoundaryBossFeatureData.SetTangentApplyToAll`
- `IBoundaryBossFeatureData.SetTangentDirectionReversed`
- `IBoundaryBossFeatureData.SetTangentInfluence`
- `IBoundaryBossFeatureData.SetTangentLength`
