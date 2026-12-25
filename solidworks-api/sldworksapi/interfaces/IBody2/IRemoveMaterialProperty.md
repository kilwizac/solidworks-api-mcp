---
type: method
interface: IBody2
member: IRemoveMaterialProperty
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents, geometry]
---

# IBody2.IRemoveMaterialProperty

Removes the material property values (e.g., color) from the body in the specified configurations in parts and assemblies.

## Signature

```csharp
System.Boolean IRemoveMaterialProperty(System.Int32 Config_opt, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_count` (System.Int32): Number of configurations in the part or assembly
- `Config_names` (System.String): Array of configuration names

## Return Value

True if the material is removed from the body, false if not

## Remarks

Before calling this method, call IModelDoc2::GetConfigurationCount to get the value for Config_Count.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IBody2.RemoveMaterialProperty`
- `IBody2.IGetMaterialPropertyValuesForFace`
- `IBody2.IMaterialPropertyValues2`
- `IBody2.MaterialPropertyValues2`
- `IBody2.GetMaterialIdName2`
- `IBody2.GetMaterialPropertyName`
- `IBody2.SetMaterialIdName2`
- `IBody2.SetMaterialProperty`
- `IBody2.SetMaterialUserName2`
- `IBody2.GetMaterialUserName2`
