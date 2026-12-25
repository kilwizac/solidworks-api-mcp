---
type: interface
interface: IAdvancedHoleElementData
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
---

# IAdvancedHoleElementData

Allows access to Advanced Hole element data.

## Remarks

IAdvancedHoleElementData is extended by the following:
- ICounterboreElementData
- ICountersinkElementData
- IStraightElementData
- IStraightTapElementData
- ITaperedTapElementData

After accessing the IAdvancedHoleElementData object, cast it to a hole type-specific object using one of the interfaces above and set the hole type-specific properties.

To create an Advanced Hole feature, see the IFeatureManager::AdvancedHole Remarks.

## Availability

Listed as new in SOLIDWORKS 2018 SP0 by the release notes.

## Examples

- [Create Advanced Hole Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Advanced_Hole_Example_VB.htm)
- [Create Advanced Hole Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Advanced_Hole_Example_VBNET.htm)
- [Create Advanced Hole Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Advanced_Hole_Example_CSharp.htm)

## See Also

- `IAdvancedHoleFeatureData`

## Accessors

- `IModelDocExtension.CreateAdvancedHoleElementData`
