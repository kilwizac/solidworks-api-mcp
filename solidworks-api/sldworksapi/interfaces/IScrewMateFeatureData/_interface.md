---
type: interface
interface: IScrewMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# IScrewMateFeatureData

Allows access to a screw mate feature.

## Remarks

A screw mate consists of two components, where:
- Components are concentric.
- Translation of one component along the axis causes rotation of the other component according to a pitch relationship.
- Rotation of one component causes translation of the other component.

IMateFeatureData is the parent of this mate interface.

To create a screw mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify IScrewMateFeatureData::EntitiesToMate or use IModelDocExtension::SelectByID2 to pre-select the entities using Mark = 1.
3. Specify other properties of the ScrewMateFeatureData object. as required.

To edit a screw mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a ScrewMateFeatureData object.
3. Modify the ScrewMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete this screw mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Screw Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Screw_Mate_Example_CSharp.htm)
- [Example on the help page of IScrewMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IScrewMateFeatureData.html)
