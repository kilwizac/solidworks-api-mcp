---
type: interface
interface: IPerpendicularMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# IPerpendicularMateFeatureData

Allows access to a perpendicular mate feature.

## Remarks

A perpendicular mate places selected items at a 90⁰ angle.

IMateFeatureData is the parent of this mate interface.

To create a perpendicular mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify IPerpendicularMateFeatureData::EntitiesToMate or use IModelDocExtension::SelectByID2 to pre-select the entities to mate using Mark = 1.
3. Specify other properties of the PerpendicularMateFeatureData object.

To edit a perpendicular mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a PerpendicularMateFeatureData object.
3. Modify the PerpendicularMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete this perpendicular mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Standard Mates (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Standard_Mates_Example_VB.htm)
- [Create Standard Mates (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Standard_Mates_Example_CSharp.htm)
