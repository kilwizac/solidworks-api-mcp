---
type: method
interface: IMassProperty
member: SetOverridePrincipleAxesOrientation
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [documents]
---

# IMassProperty.SetOverridePrincipleAxesOrientation

Overrides the orientation of the specified principal axis of inertia for the model currently being edited in this part or assembly document.

## Signature

```csharp
System.Boolean SetOverridePrincipleAxesOrientation(System.Int32 Axis, System.Object Value, System.Int32 Config_option, System.Object Config_names)
```

## Parameters

- `Axis` (System.Int32):

  One of the following principal axes:
  - 0 = X axis
  - 1 = Y axis
  - 2 = Z axis
- `Value` (System.Object): An array of three doubles of the x, y, and z coordinates of Axis
- `Config_option` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names; valid only if Config_option = swInConfigurationOpts_e.swSpecifyConfiguration

## Return Value

True if orientation of principal axis is overridden, false if not

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## See Also

- `IMassProperty.ISetOverridePrincipleAxesOrientation`
- `IMassProperty.PrincipleAxesOfInertia`
