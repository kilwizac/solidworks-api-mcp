---
type: method
interface: IMassProperty
member: ISetOverrideMomentsOfInertiaValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [documents]
---

# IMassProperty.ISetOverrideMomentsOfInertiaValue

Overrides the moments of inertia of the model currently being edited in this part or assembly document.

## Signature

```csharp
System.Boolean ISetOverrideMomentsOfInertiaValue(System.Int32 ReferenceFrame, System.String CoordinateSystemName, ref System.Double Value, System.Int32 Config_option, System.Int32 Config_numbers, ref System.String Config_names)
```

## Parameters

- `ReferenceFrame` (System.Int32): Frame of reference as defined in swMomentsOfInertiaReferenceFrame_e
- `CoordinateSystemName` (System.String): Name of coordinate system; valid only if ReferenceFrame = swMomentsOfInertiaReferenceFrame_e.swMomentsOfInertiaReferenceFrame_UserCoordinateSystem
- `Value` (System.Double):

  - in-process, unmanaged C++: Pointer to an array of nine doubles: [ Lxx, Lxy, Lxz, Lyx, Lyy, Lyz, Lzx, Lzy, Lzz ]
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.
- `Config_option` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_numbers` (System.Int32): Number of configurations
- `Config_names` (System.String):

  - in-process, unmanaged C++: Pointer to an array of configuration names of size Config_numbers; valid only if Config_option = swInConfigurationOpts_e.swSpecifyConfiguration
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Return Value

True if the moments of inertia are overridden, false if not

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## See Also

- `IMassProperty.SetOverrideMomentsOfInertiaValue`
- `IMassProperty.OverrideMomentsOfInertia`
