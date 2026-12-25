---
type: method
interface: IMassProperty
member: SetOverrideMomentsOfInertiaValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [documents]
---

# IMassProperty.SetOverrideMomentsOfInertiaValue

Overrides the moments of inertia of the model currently being edited in this part or assembly document.

## Signature

```csharp
System.Boolean SetOverrideMomentsOfInertiaValue(System.Int32 ReferenceFrame, System.String CoordinateSystemName, System.Object Value, System.Int32 Config_option, System.Object Config_names)
```

## Parameters

- `ReferenceFrame` (System.Int32): Frame of reference as defined in swMomentsOfInertiaReferenceFrame_e
- `CoordinateSystemName` (System.String): Name of coordinate system; valid only if ReferenceFrame = swMomentsOfInertiaReferenceFrame_e.swMomentsOfInertiaReferenceFrame_UserCoordinateSystem
- `Value` (System.Object): Array of nine doubles: [ Lxx, Lxy, Lxz, Lyx, Lyy, Lyz, Lzx, Lzy, Lzz ]
- `Config_option` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names; valid only if Config_option = swInConfigurationOpts_e.swSpecifyConfiguration

## Return Value

True if the moments of inertia are overridden, false if not

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Get and Override Mass Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_using_MassProperty_Object_Example_VB.htm)
- [Get and Override Mass Properties (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_Using_IMassProperty_Example_VBNET.htm)
- [Get and Override Mass Properties (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mass_Properties_Using_IMassProperty_Example_CSharp.htm)

## See Also

- `IMassProperty.ISetOverrideMomentsOfInertiaValue`
- `IMassProperty.OverrideMomentsOfInertia`
