---
type: method
interface: IModelViewManager
member: CreateSectionView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IModelViewManager.CreateSectionView

Creates a section view in parts and assemblies.

## Signature

```csharp
System.Boolean CreateSectionView(SectionViewData SectionData)
```

## Parameters

- `SectionData` (SectionViewData): Section view data

## Return Value

True if the section view is created, false if not (see Remarks)

## Remarks

To create a section view in a part or assembly:
1. Use IModelViewManager::CreateSectionViewData to create the SectionViewData object.
2. Set the properties of ISectionViewData.
3. Use IModelViewManager::CreateSectionView to create the section view. This method only returns whether it successfully created the section view. It does not return whether it created valid section bodies. Set ISectionViewData::Redraw to true to have IModelViewManager::CreateSectionView validate and return a status for section bodies instead of section views.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create Section View in Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_CSharp.htm)
- [Create Section View in Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VBNET.htm)
- [Create Section View in Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VB.htm)

## See Also

- `IModelViewManager.GetSectionViewData`
- `IModelViewManager.RemoveSectionView`
