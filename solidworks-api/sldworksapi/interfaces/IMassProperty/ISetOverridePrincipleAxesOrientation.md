---
type: method
interface: IMassProperty
member: ISetOverridePrincipleAxesOrientation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [documents]
---

# IMassProperty.ISetOverridePrincipleAxesOrientation

Overrides the orientation of the specified principal axis of inertia for the model currently being edited in this part or assembly document.

## Signature

```csharp
System.Boolean ISetOverridePrincipleAxesOrientation(System.Int32 Axis, ref System.Double Value, System.Int32 Config_option, System.Int32 Config_numbers, ref System.String Config_names)
```

## Parameters

- `Axis` (System.Int32):

  One of the following principal axes:
  - 0 = X axis
  - 1 = Y axis
  - 2 = Z axis
- `Value` (System.Double):

  - in-process, unmanaged C++: Pointer to an array of three doubles of the x, y, and z coordinates of the specified principal Axis
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.
- `Config_option` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_numbers` (System.Int32): Number of configurations
- `Config_names` (System.String):

  - in-process, unmanaged C++: Pointer to an array of configuration names of size Config_numbers; valid only if Config_option = swInConfigurationOpts_e.swSpecifyConfiguration
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Return Value

True if orientation of principal axis is overridden, false if not

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## See Also

- `IMassProperty.SetOverridePrincipleAxesOrientation`
- `IMassProperty.PrincipleAxesOfInertia`
