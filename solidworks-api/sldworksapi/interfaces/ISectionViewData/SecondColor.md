---
type: property
interface: ISectionViewData
member: SecondColor
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, ui]
readonly: false
---

# ISectionViewData.SecondColor

Gets or sets the second color of the section view in the part or assembly.

## Signature

```csharp
System.Int32 SecondColor {get; set;}
```

## Return Value

RGB value of the second color

## Remarks

Use ISectionViewData::ShowSectionCap to display the caps of section views and ISectionView::KeepCapColor to color them.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create Section View in Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_CSharp.htm)
- [Create Section View in Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VBNET.htm)
- [Create Section View in Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VB.htm)
- [Get Section View Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_CSharp.htm)
- [Get Section View Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_VBNET.htm)
- [Get Section View Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_VB.htm)

## See Also

- `ISectionViewData.FirstColor`
- `ISectionViewData.ThirdColor`
