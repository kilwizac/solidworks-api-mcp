---
type: property
interface: ISectionViewData
member: ShowSectionCap
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, ui]
readonly: false
---

# ISectionViewData.ShowSectionCap

Gets or sets whether to cap the section views.

## Signature

```csharp
System.Boolean ShowSectionCap {get; set;}
```

## Return Value

True to cap the section views, false to see inside the model (see Remarks)

## Remarks

After setting this property to true, specify whether to color the caps by setting ISectionViewData::KeepCapColor.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create Section View in Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_CSharp.htm)
- [Create Section View in Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VBNET.htm)
- [Create Section View in Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_in_Model_Example_VB.htm)
- [Get Section View Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_CSharp.htm)
- [Get Section View Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_VBNET.htm)
- [Get Section View Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Section_View_Data_Example_VB.htm)
