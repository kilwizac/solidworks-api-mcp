---
type: interface
interface: IChainPatternFeatureData
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [features]
---

# IChainPatternFeatureData

Allows access to a chain component pattern feature.

## Remarks

This interface supports the following chain component patterns:
- distance
- distance linkage
- connected linkage

Read Pattern Features and their Feature Data Objects.

Before calling IFeatureManager::CreateDefinition, you must pre-select the entities needed to populate the chain component pattern.

| Entity to select | Corresponding Chain Pattern PropertyManager control | Selection mark | Number of selections |
|---|---|---|---|
| 2D or 3D sketch containing an open or closed loop, Sketch line, or; Model edge | Path | 2 | 1 for all types of chain patterns |
| Assembly component | Chain Group 1 Component to Pattern | 1 | 1 for all types of chain patterns |
| Cylindrical face, Circular or linear edge, Sketch point, Vertex, or; Reference axis | Chain Group 1 Path Link 1 | 256 | 1 for all types of chain patterns |
| Cylindrical face, Circular or linear edge, Sketch point, Vertex, or; Reference axis | Chain Group 1 Path Link 2 | 512 | 1 for distance linkage or connected linkage; None for distance |
| Component plane or planar face | Chain Group 1 Path Alignment Plane | 16384 | 1 for all types of chain patterns |
| Assembly component | Chain Group 2 Component to Pattern | 2048 | 1 for connected linkage; None for distance or linkage distance |
| Cylindrical face, Circular or linear edge, Sketch point, Vertex, or; Reference axis | Chain Group 2 Path Link 1 | 4096 | 1 for connected linkage; None for distance or linkage distance |
| Cylindrical face, Circular or linear edge, Sketch point, Vertex, or; Reference axis | Chain Group 2 Path Link 2 | 8192 | 1 for connected linkage; None for distance or linkage distance |
| Component plane or planar face | Group 2 Path Alignment Plane | 32768 | 1 for connected linkage; None for distance or linkage distance |
| Assembly plane | Face normal alignment | 1024 | 1 if the chain path is a sketch line; None for all other types of paths |

You must call IFeatureManager::CreateFeature after initializing this feature data object in order to successfully create the chain component pattern feature.

## Availability

Listed as new in SOLIDWORKS 2016 SP0 by the release notes.

## Examples

- [Create and Modify Distance Chain Pattern Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Distance_Chain_Pattern_Feature_Example_CSharp.htm)
- [Create and Modify Distance Chain Pattern Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Distance_Chain_Pattern_Feature_Example_VBNET.htm)
- [Create and Modify Distance Chain Pattern Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_and_Modify_Distance_Chain_Pattern_Feature_Example_VB.htm)

## Accessors

- `IFeature.GetDefinition`
- `IFeatureManager.CreateDefinition`
