---
type: interface
interface: IMate2
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [assemblies]
---

# IMate2

Allows access to various assembly mate parameters.

## Remarks

To get the IMate2 object, you must first get it as a IFeature object and then use IFeature::GetSpecificFeature2 or QueryInterface to return the IMate2 interface.

The IMate2 object is actually a subfeature beneath a MateGroup feature. To access the IMate2 subfeature by traversing the FeatureManager design tree, you can call IFeature::GetFirstSubFeature or IFeature::IGetFirstSubFeature and then IFeature::GetNextSubFeature or IFeature::IGetNextSubFeature when the current feature type is MateGroup.

## Examples

- [Get Mates and Mate Entities (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_and_Mate_Entities_Example_CSharp.htm)
- [Get Mates and Mate Entities (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_and_Mate_Entities_Example_VBNET.htm)
- [Get Mates and Mate Entities (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mates_and_Mate_Entities_Example_VB.htm)

## See Also

- `IMateEntity2`
- `IMateLoadReference`
- `IAssemblyDoc`

## Accessors

- `IAssemblyDoc.AddConcentricMateWithTolerance`
- `IAssemblyDoc.AddDistanceMate`
- `IAssemblyDoc.AddMate3`
- `IAssemblyDoc.AutoMateRepair`
- `IAssemblyDoc.CollectAllSupportiveMates`
- `IComponent2.GetMates`
- `IFeature.GetSpecificFeature2`
- `IMate2.GetLinkedMate`
- `IMateControllerFeatureData.Mates`
- `IMateLoadReference.Mate`
- `IMoveCopyBodyFeatureData.AddMate`
- `IMoveCopyBodyFeatureData.IAddMate`
