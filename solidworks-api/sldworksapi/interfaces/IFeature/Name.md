---
type: property
interface: IFeature
member: Name
returns: System.String
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [features]
readonly: false
---

# IFeature.Name

Gets or sets the name of the current feature.

## Signature

```csharp
System.String Name {get; set;}
```

## Return Value

Name of the feature

## Remarks

Feature names can be seen in the FeatureManager design tree of any part or assembly.

Any change to a feature name is not visible to the user until a rebuild has been done. See IModelDoc2::EditRebuild3.

If you are setting the name of a feature, then the new name must be unique in the FeatureManager design tree. If the name is not unique, then the name is not changed. Also, the name cannot contain characters that are reserved by SOLIDWORKS.

## Examples

- [Access Assembly (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Assembly_Example_CPlusPlus_COM.htm)
- [Get Parent Features (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Parent_Features_Example_CPlusPlus_COM.htm)
- [Get Selected Feature (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Selected_Feature_Example_CPlusPlus_COM.htm)
- [Get Sketches (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Sketches_Example_CPlusPlus_COM.htm)
- [Find Total Length of Sketch Segments in Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Total_Length_of_Sketch_Segments_in_Sketch_Example_VB.htm)
- [Get Section Properties for Faces from Section Planes (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_Properties_Example_VB.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VBNET.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_CSharp.htm)
- [Traverse Assembly at Component and Feature Levels Using Recursion (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Assembly_at_Component_and_Feature_Levels_Using_Recursion_Example_VB.htm)

## See Also

- `IFeature.GetNameForSelection`
