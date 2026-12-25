---
type: method
interface: IComponent2
member: GetMaterialPropertyValues2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
---

# IComponent2.GetMaterialPropertyValues2

Gets the material properties for this component.

## Signature

```csharp
System.Object GetMaterialPropertyValues2(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names for this component (see Remarks)

## Return Value

The material properties values include the color (R,G,B values), reflectivity (ambient, diffuse, specular, shininess), transparency, and emission.

## Remarks

If you set Config_opt to swThisConfiguration or swAllConfiguration, then pass an empty Variant, Nothing, or any Variant because Config_names is ignored.

The format of material_values is an array of doubles:

[ R, G, B, Ambient, Diffuse, Specular, Shininess, Transparency, Emission ]

Valid values are from 0 to 1 for all variables. If material_values is all -1 values, then material property values were not assigned to the component. Therefore, the component will have the default properties in the user interface.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IComponent2.RemoveMaterialProperty2`
- `IComponent2.SetMaterialPropertyValues2`
- `IComponent2.IGetMaterialPropertyValues2`
- `IComponent2.MaterialPropertyValues`
- `IComponent2.GetModelMaterialPropertyValues`
- `IComponent2.IGetModelMaterialPropertyValues`
