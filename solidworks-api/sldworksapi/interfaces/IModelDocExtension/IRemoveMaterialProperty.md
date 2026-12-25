---
type: method
interface: IModelDocExtension
member: IRemoveMaterialProperty
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, ui]
---

# IModelDocExtension.IRemoveMaterialProperty

Removes material property values from this model.

## Signature

```csharp
System.Boolean IRemoveMaterialProperty(System.Int32 Config_opt, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration options as defined by swInConfigurationOpts_e
- `Config_count` (System.Int32): Number of configurations
- `Config_names` (System.String): Array of configurations

## Return Value

True if material property values are removed, false if not

## Remarks

This method is intended to be used on features that have a changed material property value, for example, color.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IModelDocExtension.GetMaterialPropertyValues`
- `IModelDocExtension.IGetMaterialPropertyValues`
- `IModelDocExtension.ISetMaterialPropertyValues`
- `IModelDocExtension.SetMaterialPropertyValues`
- `IModelDocExtension.RemoveMaterialProperty`
