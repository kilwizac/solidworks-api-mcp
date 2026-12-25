---
type: interface
interface: IDistanceMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
---

# IDistanceMateFeatureData

Allows access to a distance mate or a limit distance mate feature.

## Remarks

A distance mate places selected items at a specified distance. A limit distance mate is an advanced mate that allows components to move within a range of distances. Use IDistanceMateFeatureData::IsAdvancedMate to determine whether this is a limit distance mate.

IMateFeatureData is the parent of this mate interface.

To create either a distance mate or a limit distance mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify IDistanceMateFeatureData::EntitiesToMate or use IModelDocExtension::SelectByID2 to pre-select the entities using Mark = 1.
3. Specify other properties of the DistanceMateFeatureData object.

To edit a distance mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a DistanceMateFeatureData object.
3. Modify the DistanceMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete a distance mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2018 SP0 by the release notes.

## Examples

- [Create and Edit Limit Distance Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Limit_Distance_Mate_Example_VB.htm)
- [Create and Edit Limit Distance Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Limit_Distance_Mate_Example_CSharp.htm)
