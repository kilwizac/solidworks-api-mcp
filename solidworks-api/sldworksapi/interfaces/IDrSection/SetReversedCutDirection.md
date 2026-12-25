---
type: method
interface: IDrSection
member: SetReversedCutDirection
returns: void
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [drawings]
---

# IDrSection.SetReversedCutDirection

Sets whether the section cut direction is reversed from the default.

## Signature

```csharp
void SetReversedCutDirection(System.Boolean Reversed)
```

## Parameters

- `Reversed` (System.Boolean): True reverses the section cut direction from the default, false does not

## Remarks

Call IModelDoc2::EditRebuild3 after calling this method.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Create Section View and Get Some Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_CSharp.htm)
- [Create Section View and Get Some Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_VBNET.htm)
- [Create Section View and Get Some Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_and_Get_Some_Data_Example_VB.htm)

## See Also

- `IDrSection.GetReversedCutDirection`
