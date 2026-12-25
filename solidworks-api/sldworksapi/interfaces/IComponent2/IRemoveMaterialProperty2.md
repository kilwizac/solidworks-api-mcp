---
type: method
interface: IComponent2
member: IRemoveMaterialProperty2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
---

# IComponent2.IRemoveMaterialProperty2

Removes material property values from the component.

## Signature

```csharp
System.Boolean IRemoveMaterialProperty2(System.Int32 Config_opt, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration options as defined by swInConfigurationOpts_e
- `Config_count` (System.Int32): Number of configurations for this component
- `Config_names` (System.String): Array of configuration names for this component

## Return Value

True if the material property values are removed, false if not

## Remarks

This method is intended to be used on components whose material property value has changed; for example, color.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.o

## See Also

- `IComponent2.GetMaterialPropertyValues2`
- `IComponent2.IGetMaterialPropertyValues2`
- `IComponent2.RemoveMaterialProperty2`
- `IComponent2.ISetMaterialPropertyValues2`
- `IComponent2.SetMaterialPropertyValues2`
- `IComponent2.MaterialPropertyValues`
- `IComponent2.IMaterialPropertyValues`
