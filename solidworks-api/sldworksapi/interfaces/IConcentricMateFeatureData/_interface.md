---
type: interface
interface: IConcentricMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# IConcentricMateFeatureData

Allows access to a concentric mate feature.

## Remarks

A concentric mate:
- Places selections so that they share the same axis.
- Can be configured to prevent rotation.

IMateFeatureData is the parent of this mate interface.

To create a concentric mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify IConcentricMateFeatureData::EntitiesToMate or use IModelDocExtension::SelectByID2 to pre-select the entities to mate using Mark = 1.
3. Specify other properties of the ConcentricMateFeatureData object.

To edit a concentric mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a ConcentricMateFeatureData object.
3. Modify the ConcentricMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete this concentric mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Standard Mates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Standard_Mates_Example_VB.htm)
- [Create Standard Mates (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Standard_Mates_Example_CSharp.htm)
