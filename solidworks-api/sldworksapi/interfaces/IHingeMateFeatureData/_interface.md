---
type: interface
interface: IHingeMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# IHingeMateFeatureData

Allows access to a hinge mate feature.

## Remarks

A hinge mate:
- Limits the movement between two components to one rotational degree of freedom.
- Can also limit the angular movement between two components.
- Acts like a concentric mate and a coincident mate.

IMateFeatureData is the parent of this mate interface.

To create a hinge mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify IHingeMateFeatureData::EntitiesToMate for each EntityType or use IModelDocExtension::SelectByID2 to pre-select the entities using Mark = 1 for the concentric entities, Mark = 32768 for the coincident entities, and Mark = 65536 for the angle entities.
3. Specify other properties of the HingeMateFeatureData object as required.

To edit a hinge mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a HingeMateFeatureData object.
3. Modify the HingeMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete a hinge mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Hinge Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Hinge_Mate_Example_CSharp.htm)
- [Example on the help page of IHingeMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IHingeMateFeatureData.html)
