---
type: interface
interface: IParallelMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# IParallelMateFeatureData

Allows access to a parallel mate feature.

## Remarks

A parallel mate places selected items a constant distance apart.

IMateFeatureData is the parent of this mate interface.

To create a parallel mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify IParallelMateFeatureData::EntitiesToMate or use IModelDocExtension::SelectByID2 to pre-select the entities to mate using Mark = 1.
3. Specify other properties of the ParallelMateFeatureData object.

To edit a parallel mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a ParallelMateFeatureData object.
3. Modify the ParallelMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete this parallel mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Standard Mates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Standard_Mates_Example_VB.htm)
- [Create Standard Mates (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Standard_Mates_Example_CSharp.htm)
