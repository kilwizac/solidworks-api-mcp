---
type: method
interface: IFeature
member: IRemoveMaterialProperty2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeature.IRemoveMaterialProperty2

Removes material property values from this feature.

## Signature

```csharp
System.Boolean IRemoveMaterialProperty2(System.Int32 Config_opt, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_count` (System.Int32): Number of configurations
- `Config_names` (System.String):

  - in-process, unmanaged C++: Pointer to an array of configuration names

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Return Value

True if material property values are removed, false if not

## Remarks

This method is intended to be used on features that have a changed material property value; for example, color.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IFeature.GetMaterialPropertyValues2`
- `IFeature.IGetMaterialPropertyValues2`
- `IFeature.RemoveMaterialProperty2`
- `IFeature.SetMaterialPropertyValues2`
