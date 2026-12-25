---
type: interface
interface: IGearMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# IGearMateFeatureData

Allows access to gear mate features.

## Remarks

A gear mate forces two components to rotate relative to one another about selected axes.

IMateFeatureData is the parent of this mate interface.

To create a gear mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify IGearMateFeatureData::EntitiesToMate or use IModelDocExtension::SelectByID2 to pre-select the entities using Mark = 1.
3. Specify other properties of the GearMateFeatureData object.

To edit a gear mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a GearMateFeatureData object.
3. Modify the GearMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete a gear mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Gear Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Gear_Mate_Example_CSharp.htm)
- [Example on the help page of IGearMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGearMateFeatureData.html)
