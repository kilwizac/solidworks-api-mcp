---
type: method
interface: IModelViewManager
member: CreateSectionViewData
returns: SectionViewData
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IModelViewManager.CreateSectionViewData

Creates an empty ISectionViewData object whose properties you set before creating a section view in a part or an assembly.

## Signature

```csharp
SectionViewData CreateSectionViewData()
```

## Return Value

Section view data

## Remarks

To create a section view in a part or assembly:
1. Use this method to create the SectionViewData object.
2. Set the properties of ISectionViewData.
3. Use IModelViewManager::CreateSectionView to create the section view. IModelViewManager::CreateSectionView only returns whether it successfully created the section view. It does not return whether it created valid section bodies. Set ISectionViewData::Redraw to true to have IModelViewManager::CreateSectionView validate and return a status for section bodies.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create Section View in Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_CSharp.htm)
- [Create Section View in Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VBNET.htm)
- [Create Section View in Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VB.htm)

## See Also

- `IModelViewManager.GetSectionViewData`
- `IModelViewManager.RemoveSectionView`
