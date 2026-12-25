---
type: method
interface: IFeature
member: GetNextSubFeature
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IFeature.GetNextSubFeature

Gets the next sub-feature from the owner of this sub-feature.

## Signature

```csharp
System.Object GetNextSubFeature()
```

## Return Value

Next sub-feature

## Remarks

If no sub-feature exists, then this method returns NULL.

## Examples

- [Iterate Through Dimensions in Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Iterate_Through_Dimensions_in_Model_Example_VB.htm)
- [Traverse All Cosmetic Threads (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_All_Cosmetic_Threads_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Level_Example_VB.htm)
- [Traverse Subfeatures (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_SubFeatures_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VBNET.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_CSharp.htm)

## See Also

- `IFeature.IGetNextSubFeature`
- `IFeature.MakeSubFeature`
- `IFeature.GetChildren`
- `IFeature.GetFirstSubFeature`
- `IFeature.GetNextFeature`
- `IFeature.IGetFirstSubFeature`
- `IFeature.IGetNextFeature`
- `IComponent2.FirstFeature`
- `IModelDoc2.FirstFeature`
- `IModelDoc2.IFirstFeature`
- `IPartDoc.FirstFeature`
- `IPartDoc.IFirstFeature`
- `IFeature.GetOwnerFeature`
