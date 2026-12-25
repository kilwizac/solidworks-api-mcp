---
type: method
interface: IFeature
member: GetNextFeature
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
---

# IFeature.GetNextFeature

Gets the next feature in the part.

## Signature

```csharp
System.Object GetNextFeature()
```

## Return Value

Next feature

## Remarks

This method:
- allows you to access suppressed features.
- returns features in the current order for the model, and this order changes when the model is edited.

Your application should not assume that:
- features retain the same relative or absolute position throughout the model’s lifetime. For example, you should not assume that Sketch1 always appears before Sketch2.
- any feature has a specific name. Because features can be renamed, you cannot assume that the first reference plane feature is named Plane1.

When traversing the FeatureManager design tree, your application should use IFeature::GetTypeName2 and IFeature::GetSpecificFeature2 to identify specific features instead of relying solely on IFeature::Name.

This method returns features in the model definition order, which is not the same as the order displayed in the user interface. See ITreeControlItem for details.

IFeature::GetFirstSubFeature and IFeature::IGetFirstSubFeature provide access to subfeatures.

## Examples

- [Iterate through Dimensions in Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Iterate_Through_Dimensions_in_Model_Example_VB.htm)
- [Select Plane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Plane_Example_VB.htm)
- [Set Dimensions to Mid-tolerance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Dimensions_to_Mid-Tolerance_Example_VB.htm)
- [Suppress or Unsuppress Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Feature_Suppression_Example_VB.htm)
- [Traverse All Cosmetic Threads (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_All_Cosmetic_Threads_Example_VB.htm)
- [Traverse Assembly at Component and Feature Level (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Level_Example_VB.htm)
- [Traverse Subfeatures (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_SubFeatures_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_CSharp.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VBNET.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VB.htm)

## See Also

- `IFeature.GetNextSubFeature`
- `IFeature.IGetNextFeature`
- `IFeature.IGetNextSubFeature`
- `IComponent2.FirstFeature`
- `IPartDoc.FirstFeature`
- `IPartDoc.IFirstFeature`
- `IModelDoc2.FirstFeature`
- `IModelDoc2.IFirstFeature`
