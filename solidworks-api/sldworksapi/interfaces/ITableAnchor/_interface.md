---
type: interface
interface: ITableAnchor
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings]
---

# ITableAnchor

Allows access to the data that defines a table anchor feature.

## Remarks

If a table anchor is selected, then it can be retrieved with ISelectionMgr::GetSelectedObject6. If the selected object type is swSelBOMTEMPS, then getting the selected object is a IFeature object. Use IFeature::GetSpecifiedFeature2 to return a TableAnchor object.

If you traverse the features and subfeatures of a drawing, then the table anchors display as subfeatures of the sheet format. When IFeature::GetTypeName returns GeneralTableAnchor, HoleTableAnchor, WeldmentCutListAnchor, RevisionTableAnchor, or BomTemplate, use IFeature::GetSpecificFeature2 to return a ITableAnchor object.

NOTE: Weld table anchors are not currently supported.

You can also retrieve a ITableAnchor object from the ISheet object using ISheet::TableAnchor. There is only one anchor of each type on a sheet format.

## Examples

- [Get Table Anchor (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Table_Anchor_Example_VB.htm)
- [Get and Set Table Anchor of Hole Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Table_Anchor_of_Hole_Table_Example_VB.htm)
- [Get and Set Table Anchor of Hole Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Table_Anchor_of_Hole_Table_Example_VBNET.htm)
- [Get and Set Table Anchor of Hole Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Table_Anchor_of_Hole_Table_Example_CSharp.htm)

## Accessors

- `IFeature.GetDefinition`
- `IFeature.IGetDefinition`
- `ISheet.SetAsTableAnchor`
- `ISheet.TableAnchor`
