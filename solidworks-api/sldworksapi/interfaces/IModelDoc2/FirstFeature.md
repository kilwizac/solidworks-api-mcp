---
type: method
interface: IModelDoc2
member: FirstFeature
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
---

# IModelDoc2.FirstFeature

Gets the first feature in the document.

## Signature

```csharp
System.Object FirstFeature()
```

## Return Value

First feature in the document

## Remarks

This method:
- is identical to IPartDoc::FirstFeature, but is available on the IModelDoc2 interface to include access to assemblies and drawings.
- can access the first feature even if it is suppressed.
- returns features in the current order for the model, and this order changes when the model is edited.

Your application should not assume that:
- features retain the same relative or absolute position throughout the model’s lifetime. For example, you should not assume that Sketch1 always appears before Sketch2.
- any feature has a specific name. Because features can be renamed, you cannot assume that the first reference plane feature is named Plane1.

When traversing the FeatureManager design tree, your application should use IFeature::GetTypeName2 and IFeature::GetSpecificFeature2 to identify specific features instead of relying solely on IFeature::Name.

This method returns features in the model definition order, which is not the same as the order displayed in the user interface. See ITreeControlItem for details.

To access the next feature in the FeatureManager design tree and subfeatures, use IFeature::GetNextFeature or IFeature::IGetNextFeature and IFeature::GetFirstSubFeature or IFeature::IGetFirstSubFeature methods, respectively.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get All Sheet Metal Feature Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Sheet_Metal_Feature_Data_Example_VB.htm)
- [Iterate Through Dimensions in Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Iterate_Through_Dimensions_in_Model_Example_VB.htm)
- [Select Plane (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Plane_Example_VB.htm)
- [Set Dimensions to Mid-Tolerance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Dimensions_to_Mid-Tolerance_Example_VB.htm)
- [Traverse All Cosmetic Threads (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_All_Cosmetic_Threads_Example_VB.htm)
- [Traverse Assembly and Hide All Sketches (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_and_Hide_All_Sketches_Example_VB.htm)
- [Insert and Change DeleteFace Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Change_DeleteFace_Feature_Example_CSharp.htm)
- [Insert and Change DeleteFace Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Change_DeleteFace_Feature_Example_VBNET.htm)
- [Insert and Change DeleteFace Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Change_DeleteFace_Feature_Example_VB.htm)
- [Roll Back Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Roll_Back_Model_Example_CSharp.htm)
- [Roll Back Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Roll_Back_Model_Example_VBNET.htm)
- [Roll Back Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Roll_Back_Model_Example_VB.htm)

## See Also

- `IModelDoc2.GetFeatureCount`
- `IModelDoc2.IFirstFeature`
- `IModelDoc2.IFeatureByPositionReverse`
- `IModelDoc2.FeatureByPositionReverse`
- `IPartDoc.FirstFeature`
- `IPartDoc.IFirstFeature`
- `IComponent2.FirstFeature`
