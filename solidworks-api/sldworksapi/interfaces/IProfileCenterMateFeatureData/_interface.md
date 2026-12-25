---
type: interface
interface: IProfileCenterMateFeatureData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [assemblies, features]
---

# IProfileCenterMateFeatureData

Allows access to profile center mate feature data.

## Remarks

A profile center mate centrally aligns rectangular and circular profiles to each other and fully defines the components.

IMateFeatureData is the parent of this advanced mate interface.

To create a profile center mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify IProfileCenterMateFeatureData::EntitiesToMate or use IModelDocExtension::SelectByID2 to pre-select the entities using Mark = 1.
3. Specify other properties of the ProfileCenterMateFeatureData object.

To edit a profile center mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a ProfileCenterMateFeatureData object.
3. Modify the ProfileCenterMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete a profile center mate, use IModelDocExtension::DeleteSelection2.

## Examples

- [Create and Edit Profile Center Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Profile_Center_Mate_Example_VB.htm)
- [Create and Edit Profile Center Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Profile_Center_Mate_Example_CSharp.htm)
