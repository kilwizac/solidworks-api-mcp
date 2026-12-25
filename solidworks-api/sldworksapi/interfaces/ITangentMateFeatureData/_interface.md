---
type: interface
interface: ITangentMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# ITangentMateFeatureData

Allows access to a tangent mate feature.

## Remarks

A tangent mate:
- Places selected items tangent to one another.
- Must have at least one cylindrical, conical, or spherical item.

IMateFeatureData is the parent of this mate interface.

To create a tangent mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify ITangentMateFeatureData::EntitiesToMate or use IModelDocExtension::SelectByID2 to pre-select the entities to mate using Mark = 1.
3. Specify other properties of the TangentMateFeatureData object.

To edit a tangent mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a TangentMateFeatureData object.
3. Modify the TangentMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete this tangent mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Standard Mates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Standard_Mates_Example_VB.htm)
- [Create Standard Mates (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Standard_Mates_Example_CSharp.htm)
