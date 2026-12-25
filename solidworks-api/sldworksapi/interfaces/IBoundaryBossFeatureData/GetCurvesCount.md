---
type: method
interface: IBoundaryBossFeatureData
member: GetCurvesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
---

# IBoundaryBossFeatureData.GetCurvesCount

Gets the number of curves in the specified direction in this boundary feature.

## Signature

```csharp
System.Int32 GetCurvesCount(System.Int32 Direction)
```

## Parameters

- `Direction` (System.Int32): Direction as defined in swBoundaryBossDirection_e

## Return Value

Number of curves

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Insert Boundary Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_CSharp.htm)
- [Insert Boundary Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_VBNET.htm)
- [Insert Boundary Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_VB.htm)

## See Also

- `IBoundaryBossFeatureData.D1Curves`
- `IBoundaryBossFeatureData.D2Curves`
- `IBoundaryBossFeatureData.GetAlignmentType`
- `IBoundaryBossFeatureData.GetDirectionVector`
- `IBoundaryBossFeatureData.GetDraftAngle`
- `IBoundaryBossFeatureData.GetDraftAngleReverseDirection`
- `IBoundaryBossFeatureData.GetGuideTangencyType`
- `IBoundaryBossFeatureData.GetTangentApplyToAll`
- `IBoundaryBossFeatureData.GetTangentDirectionReversed`
- `IBoundaryBossFeatureData.GetTangentInfluence`
- `IBoundaryBossFeatureData.GetTangentLength`
- `IBoundaryBossFeatureData.SetAlignmentType`
- `IBoundaryBossFeatureData.SetDirectionVector`
- `IBoundaryBossFeatureData.SetDraftAngle`
- `IBoundaryBossFeatureData.SetDraftAngleReverseDirection`
- `IBoundaryBossFeatureData.SetGuideTangencyType`
- `IBoundaryBossFeatureData.SetTangentApplyToAll`
- `IBoundaryBossFeatureData.SetTangentDirectionReversed`
- `IBoundaryBossFeatureData.SetTangentInfluence`
- `IBoundaryBossFeatureData.SetTangentLength`
