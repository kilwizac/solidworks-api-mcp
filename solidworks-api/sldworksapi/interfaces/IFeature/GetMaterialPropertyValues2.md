---
type: method
interface: IFeature
member: GetMaterialPropertyValues2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeature.GetMaterialPropertyValues2

Gets the material property values for this feature in the specified configurations.

## Signature

```csharp
System.Object GetMaterialPropertyValues2(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration options as defined by swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names for this component (see Remarks)

## Return Value

Array of material property values for this component

## Remarks

The material property values returned include the face color (R,G,B values), reflectivity (ambient, diffuse, specular, shininess), transparency, and emission. Valid values are between 0.0 and 1.0, inclusive, for all material properties. If a return value is -1, then that material property was not set for this feature.

If you set Config_opt to swThisConfiguration or swAllConfiguration, then Config_names is ignored. The size of the returned array depends on how you specify Config_opt and Config_names. See the example.

The format of the returned array:

[ R, G, B, Ambient, Diffuse, Specular, Shininess, Transparency, Emission ] * number_of_configurations

where:

number_of_configurations = number of configurations specified by Config_opt and Config_names

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Material Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Material_Properties_Example_VB.htm)

## See Also

- `IFeature.IGetMaterialPropertyValues2`
- `IFeature.ISetMaterialPropertyValues2`
- `IFeature.IRemoveMaterialProperty2`
- `IFeature.RemoveMaterialProperty2`
- `IFeature.SetMaterialPropertyValues2`
- `IFeature.HasMaterialPropertyValues`
