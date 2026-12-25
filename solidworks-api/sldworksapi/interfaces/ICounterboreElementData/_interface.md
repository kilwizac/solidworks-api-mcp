---
type: interface
interface: ICounterboreElementData
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
---

# ICounterboreElementData

Allows access to the data of a counterbore hole element in an Advanced Hole.

## Remarks

To create an Advanced Hole feature, see the IFeatureManager::AdvancedHole Remarks.

## Availability

Listed as new in SOLIDWORKS 2018 SP0 by the release notes.

## Examples

- [Create Advanced Hole Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Advanced_Hole_Example_VB.htm)
- [Create Advanced Hole Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Advanced_Hole_Example_VBNET.htm)
- [Create Advanced Hole Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Advanced_Hole_Example_CSharp.htm)

## See Also

- `ICountersinkElementData`
- `IStraightElementData`
- `IStraightTapElementData`
- `ITaperedTapElementData`
- `IFeatureManager.AdvancedHole`
- `IModelDocExtension.CreateAdvancedHoleElementData`
- `IAdvancedHoleElementData`

## Accessors

- `IAdvancedHoleFeatureData.GetFarSideElements`
- `IAdvancedHoleFeatureData.GetNearSideElements`
