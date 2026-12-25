---
type: property
interface: ISectionViewData
member: Redraw
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [documents, ui]
readonly: false
---

# ISectionViewData.Redraw

Gets or sets whether to have IModelViewManager::CreateSectionView validate and return a status for section bodies instead of section views.

## Signature

```csharp
System.Boolean Redraw {get; set;}
```

## Return Value

True to validate and return a status for newly created section bodies, false to not

## Remarks

By default, IModelViewManager::CreateSectionView returns whether it successfully created a section view. Set this property to true to have IModelViewManager::CreateSectionView check and return whether it successfully created the section bodies.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Create Section View in Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_CSharp.htm)
- [Create Section View in Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VBNET.htm)
- [Create Section View in Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VB.htm)
