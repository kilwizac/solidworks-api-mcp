---
type: interface
interface: IGeneralTableFeature
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, features]
---

# IGeneralTableFeature

Allows access to the general table feature.

## Remarks

You can get this object using:
- ISelectionMgr::GetSelectedObject6 when a general table feature is selected in the FeatureManager design tree of the drawing.
- ITableAnnotation::GeneralTableFeature.
- IGeneralTableAnnotation::GeneralTable.

The filename extension for a general table is .sldtbt. Table templates are not supplied for general tables.

## Examples

- [Hide and Show Row (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_and_Show_Row_Example_VB.htm)
- [Get General Table Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_General_Table_Feature_Example_CSharp.htm)
- [Get General Table Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_General_Table_Feature_Example_VBNET.htm)
- [Get General Table Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_General_Table_Feature_Example_VB.htm)

## See Also

- `IGeneralToleranceTableFeature`
