---
type: method
interface: IFeature
member: SetMaterialPropertyValues2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeature.SetMaterialPropertyValues2

Sets the material property values for this feature in the specified configurations.

## Signature

```csharp
void SetMaterialPropertyValues2(System.Object Material_values, System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Material_values` (System.Object): Array of material property values
- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names

## Remarks

The material properties are color (R,G,B values), reflectivity (ambient, diffuse, specular, shininess), transparency, and emission. Valid values are between 0.0 and 1.0, inclusive, for all material properties.

If you set Config_opt to swThisConfiguration or swAllConfiguration, then Config_names is ignored.

The format of the Material_values array:

[ R, G, B, Ambient, Diffuse, Specular, Shininess, Transparency, Emission ]

To see a color change, you must:
1. Specify R, G, and B, each with a value between 0.0 and 1.0, inclusive. (These values are internally multiplied by 255.0 to determine the RGB color.)
2. Specify the reflectivity properties (Diffuse, Specular, Shininess (1.0 - Specular spread/Blurriness)), each with a value greater than 0.0 and less than or equal to 1.0.
3. Specify Ambient, Transparency and Emission, each with a value between 0.0 and 1.0, inclusive.
4. Refresh the graphics area after calling this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IFeature.ISetMaterialPropertyValues2`
- `IFeature.GetMaterialPropertyValues2`
- `IFeature.IGetMaterialPropertyValues2`
- `IFeature.IRemoveMaterialProperty2`
- `IFeature.RemoveMaterialProperty2`
- `IFeature.HasMaterialPropertyValues`
