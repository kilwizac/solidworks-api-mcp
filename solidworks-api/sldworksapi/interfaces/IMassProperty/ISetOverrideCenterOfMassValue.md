---
type: method
interface: IMassProperty
member: ISetOverrideCenterOfMassValue
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [documents]
---

# IMassProperty.ISetOverrideCenterOfMassValue

Overrides the center of mass of the model currently being edited in this part or assembly document.

## Signature

```csharp
System.Boolean ISetOverrideCenterOfMassValue(ref System.Double Value, System.String CoordinateSystemName, System.Int32 Config_option, System.Int32 Config_numbers, ref System.String Config_names)
```

## Parameters

- `Value` (System.Double):

  - in-process, unmanaged C++: Pointer to an array of three doubles of the x, y, and z coordinates of the center of mass
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.
- `CoordinateSystemName` (System.String): Name of the coordinate system in which the center of mass is defined
- `Config_option` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_numbers` (System.Int32): Number of configurations
- `Config_names` (System.String):

  - in-process, unmanaged C++: Pointer to an array of configuration names of size Config_numbers; valid only if Config_option = swInConfigurationOpts_e.swSpecifyConfiguration
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Return Value

True if the center of mass is overridden, false if not

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## See Also

- `IMassProperty.SetOverrideCenterOfMassValue`
- `IMassProperty.OverrideCenterOfMass`
