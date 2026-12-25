---
type: method
interface: IDrSection
member: SetDisplayOnlySurfaceCut
returns: void
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings]
---

# IDrSection.SetDisplayOnlySurfaceCut

Sets whether to display only the surface cut by the section line.

## Signature

```csharp
void SetDisplayOnlySurfaceCut(System.Boolean Display)
```

## Parameters

- `Display` (System.Boolean): True displays only the surface cut by the section line, false does not

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Create Section View and Get Some Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_CSharp.htm)
- [Create Section View and Get Some Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_VBNET.htm)
- [Create Section View and Get Some Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_VB.htm)

## See Also

- `IDrSection.GetDisplayOnlySurfaceCut`
- `IDrSection.CutSurfaceBodies`
