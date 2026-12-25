---
type: interface
interface: IUniversalJointMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# IUniversalJointMateFeatureData

Allows access to a universal joint mate feature.

## Remarks

A universal joint (U-joint) mate consists of two components where the rotation of one component (the output shaft) about its axis is driven by the rotation of another component (the input shaft) about its axis. An example would be the U-joint between the transmission and the rear drive axle of an automobile.

IMateFeatureData is the parent of this mate interface.

To create a universal joint mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Specify IUniversalJointMateFeatureData::EntitiesToMate or use IModelDocExtension::SelectByID2 to pre-select the entities using Mark = 1.
3. Set IUniversalJointMateFeatureData::DefineJointPoint to true and specify IUniversalJointMateFeatureData::JointPoint or use IModelDocExtension::SelectByID2 to pre-select the joint point using Mark = 16384.
4. Specify other properties of the UniversalJointMateFeatureData object as required.

To edit a universal joint mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a UniversalJointMateFeatureData object.
3. Modify the UniversalJointMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete this universal joint mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Example on the help page of IUniversalJointMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IUniversalJointMateFeatureData.html)
