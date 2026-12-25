---
type: method
interface: IPropertyManagerPage2
member: SetFocus
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [ui]
---

# IPropertyManagerPage2.SetFocus

Sets focus on the specified control on this PropertyManager page.

## Signature

```csharp
System.Boolean SetFocus(System.Int32 ID)
```

## Parameters

- `ID` (System.Int32): User-defined ID of the control where to set focus

## Return Value

True if focus is set on the control, false if not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Set Focus on PropertyManager Page Control (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Focus_on_PropertyManager_Page_Control_Example_CSharp.htm)
- [Set Focus on PropertyManager Page Control (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Focus_on_PropertyManager_Page_Control_Example_VBNET.htm)
- [Set Focus on PropertyManager Page Control (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_Focus_on_PropertyManager_Page_Control_Example_VB.htm)

## See Also

- `IPropertyManagerPage2.GetFocus`
