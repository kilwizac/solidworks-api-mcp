---
type: method
interface: IModelViewManager
member: GetSectionViewData
returns: SectionViewData
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# IModelViewManager.GetSectionViewData

Gets access to the data of the specified section view.

## Signature

```csharp
SectionViewData GetSectionViewData(System.String ViewName)
```

## Parameters

- `ViewName` (System.String): Name of the section view or an empty string for the active section view

## Return Value

Section view data

## Remarks

If the specified string refers to a non-existent section view or a view that is not sectioned, then this method returns Nothing or null.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get Section View Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_CSharp.htm)
- [Get Section View Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_VBNET.htm)
- [Get Section View Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_VB.htm)

## See Also

- `IModelViewManager.CreateSectionView`
- `IModelViewManager.CreateSectionViewData`
- `IModelViewManager.RemoveSectionView`
