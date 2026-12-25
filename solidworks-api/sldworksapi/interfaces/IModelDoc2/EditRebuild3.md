---
type: method
interface: IModelDoc2
member: EditRebuild3
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.EditRebuild3

Rebuilds only those features that need to be rebuilt in the active configuration in the model.

## Signature

```csharp
System.Boolean EditRebuild3()
```

## Return Value

True if only those features that need to be rebuilt are rebuilt in the active configuration in the model, false if not

## Remarks

This method only works in-context of the active document.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Calculate Closest Distance Between Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Calculate_Closest_Distance_Between_Faces_Example_VB.htm)
- [Change Dimensions of Gear Mate (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Dimensions_of_Gear_Mate_Example_VB.htm)
- [Find Outside Edges of Face (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Outside_Edges_of_Face_Example_VB.htm)
- [Get Intersecting Face and Edge (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Intersecting_Face_and_Edge_Example_VB.htm)
- [Get Intersecting Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Intersecting_Faces_Example_VB.htm)
- [Insert DXF File and Add Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimension_Example_VB.htm)
- [Rebuild Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rebuild_Example_VB.htm)
- [Traverse Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Bodies_Example_CPlusPlusCLI.htm)
- [Modify Surface-cut Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Surface_Cut_Feature_Example_CSharp.htm)
- [Modify Surface-cut Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Surface_Cut_Feature_Example_VBNET.htm)
- [Modify Surface-cut Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Modify_Surface_Cut_Feature_Example_VB.htm)

## See Also

- `IModelDoc2.ForceRebuild3`
- `IModelDoc2.Rebuild`
- `IModelDocExtension.NeedsRebuild2`
- `IModelDocExtension.EditRebuildAll`
- `IModelDocExtension.ForceRebuildAll`
- `IConfiguration.AddRebuildSaveMark`
- `IConfiguration.NeedsRebuild`
- `IConfigurationManager.AddRebuildSaveMark`
