---
type: method
interface: IDrSection
member: SetAutoHatch
returns: void
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings]
---

# IDrSection.SetAutoHatch

Sets whether auto hatching is enabled for the section view resulting from this section cut.

## Signature

```csharp
void SetAutoHatch(System.Boolean AutoHatch)
```

## Parameters

- `AutoHatch` (System.Boolean): True enables auto hatching for the section view, false disables it

## Remarks

Automatic hatching applies only to assembly section views. For section views of parts, this method has no effect.

When the auto hatching setting is changed, regenerate the section view to see the results of this change in the user interface.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Create Section View and Get Some Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_CSharp.htm)
- [Create Section View and Get Some Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_VBNET.htm)
- [Create Section View and Get Some Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_VB.htm)

## See Also

- `IDrSection.GetAutoHatch`
- `IDrSection.ScaleHatchPattern`
