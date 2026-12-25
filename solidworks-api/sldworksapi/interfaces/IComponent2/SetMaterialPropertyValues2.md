---
type: method
interface: IComponent2
member: SetMaterialPropertyValues2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
---

# IComponent2.SetMaterialPropertyValues2

Sets the material properties for this component.

## Signature

```csharp
void SetMaterialPropertyValues2(System.Object Material_values, System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Material_values` (System.Object): Array of material values for this component (see Remarks)
- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names for this component

## Remarks

The material property values include the color (R,G,B values), reflectivity (ambient, diffuse, specular, shininess), transparency, and emission.

The format of Material_values is an array of doubles:

[ R, G, B, Ambient, Diffuse, Specular, Shininess, Transparency, Emission ]

To see a color change, you must:
1. Specify R, G, and B, each with a value between 0.0 and 1.0, inclusive. (These values are internally multiplied by 255.0 to determine the RGB color.)
2. Specify the reflectivity properties (Diffuse, Specular, Shininess (1.0 - Specular spread/Blurriness)), each with a value greater than 0.0 and less than or equal to 1.0.
3. Specify Ambient, Transparency and Emission, each with a value between 0.0 and 1.0, inclusive.
4. Refresh the graphics area after calling this method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IComponent2.ISetMaterialPropertyValues2`
- `IComponent2.IGetMaterialPropertyValues2`
- `IComponent2.GetMaterialPropertyValues2`
- `IComponent2.IRemoveMaterialProperty2`
- `IComponent2.RemoveMaterialProperty2`
- `IComponent2.IMaterialPropertyValues`
- `IComponent2.MaterialPropertyValues`
- `IComponent2.HasMaterialPropertyValues`
