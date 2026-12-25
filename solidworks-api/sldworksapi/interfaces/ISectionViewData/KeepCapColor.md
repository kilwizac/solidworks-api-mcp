---
type: property
interface: ISectionViewData
member: KeepCapColor
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [documents, ui]
readonly: false
---

# ISectionViewData.KeepCapColor

Gets or sets whether to color the caps of section views.

## Signature

```csharp
System.Boolean KeepCapColor {get; set;}
```

## Return Value

True to color the caps of section views, false to not (see Remarks)

## Remarks

This property is valid only if ISectionViewData::ShowSectionCap is true and ISectionViewData::GraphicsOnlySection is false.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Create Section View in Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VB.htm)
- [Create Section View in Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VBNET.htm)
- [Create Section View in Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_CSharp.htm)
