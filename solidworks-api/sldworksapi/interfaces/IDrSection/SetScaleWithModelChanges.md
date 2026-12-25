---
type: method
interface: IDrSection
member: SetScaleWithModelChanges
returns: void
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings]
---

# IDrSection.SetScaleWithModelChanges

Sets whether the section line scales with changes to the model.

## Signature

```csharp
void SetScaleWithModelChanges(System.Boolean ScaleWithChanges)
```

## Parameters

- `ScaleWithChanges` (System.Boolean): True scales the section line with changes to the model, false does not

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Create Section View and Get Some Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_CSharp.htm)
- [Create Section View and Get Some Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_VBNET.htm)
- [Create Section View and Get Some Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_VB.htm)

## See Also

- `IDrSection.GetScaleWithModelChanges`
