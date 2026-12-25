---
type: interface
interface: ISymmetricMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies, features]
---

# ISymmetricMateFeatureData

Allows access to symmetry mate feature data.

## Remarks

Symmetry mates force two similar entities to be symmetric about a plane or planar face.

IMateFeatureData is the parent of this advanced mate interface.

To create a symmetry mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify ISymmetricMateFeatureData::EntitiesToMate or use IModelDocExtension::SelectByID2 to pre-select the entities using Mark = 1.
3. Specify ISymmetricMateFeatureData::SymmetryPlane or use IModelDocExtension::SelectByID2 to pre-select the symmetry plane using Mark = 4.
4. Specify other properties of the SymmetricMateFeatureData object as required.

To edit a symmetry mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a SymmetricMateFeatureData object.
3. Modify the SymmetricMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete a symmetry mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2018 SP0 by the release notes.

## Examples

- [Create and Edit Symmetric Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Symmetric_Mate_Example_VB.htm)
- [Create and Edit Symmetric Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Symmetric_Mate_Example_CSharp.htm)
