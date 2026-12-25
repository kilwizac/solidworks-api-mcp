---
type: interface
interface: ICamFollowerMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# ICamFollowerMateFeatureData

Allows access to a cam-follower mate feature.

## Remarks

A cam-follower mate:
- Allows you to mate a cylinder, plane, or point on a cam-follower part to the tangent faces of a cam part.
- Appears in the FeatureManager design tree as either CamMateCoincident or CamMateTangent.

IMateFeatureData is the parent of this mate interface.

To create a cam-follower mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify ICamFollowerMateFeatureData::EntitiesToMate for each EntityType or use IModelDocExtension::SelectByID2 to pre-select the entities using Mark = 1 for the cam face and Mark = 8 for the cam-follower face or vertex.
3. Specify other properties of the CamFollowerMateFeatureData object.

To edit a cam-follower mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a CamFollowerMateFeatureData object.
3. Modify the CamFollowerMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete this cam-follower mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create a Cam-Follower Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Cam_Follower_Mate_Example_CSharp.htm)
- [Example on the help page of ICamFollowerMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICamFollowerMateFeatureData.html)
