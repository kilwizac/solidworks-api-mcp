---
type: method
interface: IComponent2
member: RemoveMaterialProperty2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
---

# IComponent2.RemoveMaterialProperty2

Removes the appearance from the component.

## Signature

```csharp
System.Boolean RemoveMaterialProperty2(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration options as defined by swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names for this component

## Return Value

True if the component's appearance is removed, false if not

## Remarks

This method is intended to be used on a component whose appearance has changed; for example, color.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Remove Material Properties from Assembly Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Remove_Material_Properties_from_Assembly_Component_Example_VB.htm)

## See Also

- `IComponent2.IRemoveMaterialProperty2`
- `IComponent2.GetMaterialPropertyValues2`
- `IComponent2.IGetMaterialPropertyValues2`
- `IComponent2.ISetMaterialPropertyValues2`
- `IComponent2.SetMaterialPropertyValues2`
- `IComponent2.MaterialPropertyValues`
- `IComponent2.IMaterialPropertyValues`
- `IComponent2.HasMaterialPropertyValues`
