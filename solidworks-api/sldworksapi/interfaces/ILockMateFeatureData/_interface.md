---
type: interface
interface: ILockMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# ILockMateFeatureData

Allows access to lock mate features.

## Remarks

A lock mate:
- Maintains the position and orientation between two components.
- Fully constrains the components.
- Is like a rigid subasssembly of components.

IMateFeatureData is the parent of this mate interface.

To create a lock mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify ILockMateFeatureData::EntitiesToMate or use IModelDocExtension::SelectByID2 to pre-select the entities to mate using Mark = 1.

To edit a lock mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a LockMateFeatureData object.
3. Modify the LockMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete this lock mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Standard Mates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Standard_Mates_Example_VB.htm)
- [Create Standard Mates (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Standard_Mates_Example_CSharp.htm)
