---
type: property
interface: ISectionViewData
member: FirstPlane
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, ui]
readonly: false
---

# ISectionViewData.FirstPlane

Gets or sets the section plane for the first section of the section view for the part or assembly.

## Signature

```csharp
System.Object FirstPlane {get; set;}
```

## Return Value

Plane or planar face

## Remarks

To select the section plane for the first section, specify 1 for Mark for IModelDocExtension::SelectByID2.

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

- `ISectionViewData.GetFirstPlaneParameters`
- `ISectionViewData.GetSecondPlaneParameters`
- `ISectionViewData.GetThirdPlaneParameters`
- `ISectionViewData.SecondPlane`
- `ISectionViewData.ThirdPlane`
