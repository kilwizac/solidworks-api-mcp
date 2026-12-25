---
type: interface
interface: ICoincidentMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# ICoincidentMateFeatureData

Allows access to a coincident mate feature.

## Remarks

A coincident mate:
- Positions the selected faces, edges, and planes so they share the same infinite plane.
- Positions two vertices so they touch.

IMateFeatureData is the parent of this mate interface.

To create a coincident mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify ICoincidentMateFeatureData::EntitiesToMate or use IModelDocExtension::SelectByID2 to pre-select the entities to mate using Mark = 1.
3. Specify other properties of the CoincidentMateFeatureData object.

To edit a coincident mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a CoincidentMateFeatureData object.
3. You cannot change the entities to mate by pre-selection. You must use ICoincidentMateFeatureData::EntitiesToMate to modify them.
4. Modify other properties of the CoincidentMateFeatureData object.
5. Call IFeature::ModifyDefinition.

To delete this coincident mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Standard Mates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Standard_Mates_Example_VB.htm)
- [Create Standard Mates (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Standard_Mates_Example_CSharp.htm)
