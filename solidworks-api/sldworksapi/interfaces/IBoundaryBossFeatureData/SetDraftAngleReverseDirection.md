---
type: method
interface: IBoundaryBossFeatureData
member: SetDraftAngleReverseDirection
returns: void
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
---

# IBoundaryBossFeatureData.SetDraftAngleReverseDirection

Sets whether the draft angle is flipped for the specified curve in the specified direction in this boundary feature.

## Signature

```csharp
void SetDraftAngleReverseDirection(System.Int32 Direction, System.Int32 GuideIndex, System.Boolean IsFlipped)
```

## Parameters

- `Direction` (System.Int32): Direction as defined in swBoundaryBossDirection_e
- `GuideIndex` (System.Int32): Index of the curve (see Remarks)
- `IsFlipped` (System.Boolean): True if the draft angle is flipped, false if not

## Remarks

Call IBoundaryBossFeatureData::GetCurvesCount to get a valid range of values for GuideIndex.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Insert Boundary Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_CSharp.htm)
- [Insert Boundary Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_VBNET.htm)
- [Insert Boundary Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Boundary_Feature_Example_VB.htm)

## See Also

- `IBoundaryBossFeatureData.GetDraftAngle`
- `IBoundaryBossFeatureData.GetDraftAngleReverseDirection`
- `IBoundaryBossFeatureData.SetDraftAngle`
