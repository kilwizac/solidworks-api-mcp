---
type: method
interface: IFeature
member: RemoveMaterialProperty2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeature.RemoveMaterialProperty2

Removes material property values from this feature.

## Signature

```csharp
System.Boolean RemoveMaterialProperty2(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names

## Return Value

True if material property values are removed, false if not

## Remarks

This method is intended to be used on features that have a changed material property value, for example, color.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IFeature.IRemoveMaterialProperty2`
- `IFeature.GetMaterialPropertyValues2`
- `IFeature.IGetMaterialPropertyValues2`
- `IFeature.ISetMaterialPropertyValues2`
- `IFeature.SetMaterialPropertyValues2`
- `IFeature.HasMaterialPropertyValues`
