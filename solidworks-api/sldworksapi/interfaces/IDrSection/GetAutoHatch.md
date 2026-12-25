---
type: method
interface: IDrSection
member: GetAutoHatch
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings]
---

# IDrSection.GetAutoHatch

Gets whether auto hatching is enabled for the section view resulting from this section cut.

## Signature

```csharp
System.Boolean GetAutoHatch()
```

## Return Value

True if auto hatching is enabled for the section view, false if it is disabled

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Create Section View and Get Some Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_CSharp.htm)
- [Create Section View and Get Some Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_VBNET.htm)
- [Create Section View and Get Some Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_VB.htm)

## See Also

- `IDrSection.SetAutoHatch`
- `IDrSection.ScaleHatchPattern`
