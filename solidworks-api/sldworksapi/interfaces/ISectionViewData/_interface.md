---
type: interface
interface: ISectionViewData
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents, ui]
---

# ISectionViewData

Allows you to create and access section views in parts and assemblies.

## Remarks

A section view is defined by multiple planes, colors, offsets, etc.

To create a section view in a part or assembly:
1. Use IModelViewManager::CreateSectionViewData to create the ISectionViewData object.
2. Set the properties of ISectionViewData.
3. Use IModelViewManager::CreateSectionView to create the section view. IModelViewManager::CreateSectionView returns whether it successfully created the section view; it does not return whether it successfully created valid section bodies. Set ISectionViewData::Redraw to true to have IModelViewManager::CreateSectionView validate and return a status for section bodies instead of section views.

## Examples

- [Create Section View in Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_CSharp.htm)
- [Create Section View in Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VBNET.htm)
- [Create Section View in Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VB.htm)
- [Get Section View Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_CSharp.htm)
- [Get Section View Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_VBNET.htm)
- [Get Section View Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_VB.htm)
- [Selectively and Transparently Section a Section View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_CSharp.htm)
- [Selectively and Transparently Section a Section View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_VBNET.htm)
- [Selectively and Transparently Section a Section View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Selectively_and_Transparently_Section_a_Section_View_Example_VB.htm)

## See Also

- `IDrSection`

## Accessors

- `IModelViewManager.CreateSectionViewData`
- `IModelViewManager.GetSectionViewData`
