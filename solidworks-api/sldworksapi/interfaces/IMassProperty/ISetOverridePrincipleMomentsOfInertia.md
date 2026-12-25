---
type: method
interface: IMassProperty
member: ISetOverridePrincipleMomentsOfInertia
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [documents]
---

# IMassProperty.ISetOverridePrincipleMomentsOfInertia

Overrides the principal moments of inertia of the model currently being edited in this part or assembly document.

## Signature

```csharp
System.Boolean ISetOverridePrincipleMomentsOfInertia(ref System.Double Value, System.Int32 Config_option, System.Int32 Config_numbers, ref System.String Config_names)
```

## Parameters

- `Value` (System.Double):

  - in-process, unmanaged C++: Pointer to an array of three doubles of the principal moments of inertia: [ Px, Py, Pz ]
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.
- `Config_option` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_numbers` (System.Int32): Number of configurations
- `Config_names` (System.String):

  - in-process, unmanaged C++: Pointer to an array of configuration names of size Config_numbers; valid only if Config_option = swInConfigurationOpts_e.swSpecifyConfiguration
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## See Also

- `IMassProperty.SetOverridePrincipleMomentsOfInertia`
- `IMassProperty.OverrideMomentsOfInertia`
