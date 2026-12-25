---
type: method
interface: IFeature
member: GetFirstSubFeature
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IFeature.GetFirstSubFeature

Gets the first sub-feature that belongs to this feature.

## Signature

```csharp
System.Object GetFirstSubFeature()
```

## Return Value

First sub-feature of this feature

## Remarks

If no sub-features exist for this feature, then this method returns NULL.

## Examples

- [Iterate Through Dimensions in Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Iterate_Through_Dimensions_in_Model_Example_VB.htm)
- [Traverse All Cosmetic Threads (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_All_Cosmetic_Threads_Example_VB.htm)
- [Traverse Subfeatures (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_SubFeatures_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_CSharp.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VBNET.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VB.htm)

## See Also

- `IFeature.GetNextSubFeature`
- `IFeature.IGetNextFeature`
- `IFeature.IGetNextSubFeature`
- `IFeatureManager.GetFeatures`
- `IFeatureManager.IGetFeatures`
- `IModelDoc2.FirstFeature`
- `IModelDoc2.IFirstFeature`
- `IPartDoc.FirstFeature`
- `IPartDoc.IFirstFeature`
- `IComponent2.FirstFeature`
- `IFeature.MakeSubFeature`
