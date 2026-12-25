---
type: interface
interface: IRackPinionMateFeatureData
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies, features]
---

# IRackPinionMateFeatureData

Allows access to a rack and pinion mate feature.

## Remarks

A rack and pinion mate consists of two components where:
- One component (the rack) causes circular rotation in another component (the pinion) and vice versa.
- Neither component is required to have gear teeth.

IMateFeatureData is the parent of this mate interface.

To create a rack and pinion mate:
1. Follow general instructions in the IAssemblyDoc::CreateMate Remarks.
2. Use IModelDocExtension::SelectByID2 to pre-select the entities using Mark = 64 for the rack edge and Mark = 128 for the pinion face.
3. Specify other properties of the RackPinionMateFeatureData object as required.

To edit a rack and pinion mate:
1. Access its feature and call IFeature::GetDefinition to get the MateFeatureData object.
2. Cast the MateFeatureData object to a RackPinionMateFeatureData object.
3. Modify the RackPinionMateFeatureData object.
4. Call IFeature::ModifyDefinition.

To delete this rack and pinion mate, use IModelDocExtension::DeleteSelection2.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Create Rack and Pinion Mate (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rack_and_Pinion_Mate_Example_CSharp.htm)
- [Example on the help page of IRackPinionMateFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRackPinionMateFeatureData.html)
