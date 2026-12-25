---
type: method
interface: IModelDocExtension
member: ISetMaterialPropertyValues
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, ui]
---

# IModelDocExtension.ISetMaterialPropertyValues

Sets the material property values for this model document.

## Signature

```csharp
void ISetMaterialPropertyValues(ref System.Double Material_values, System.Int32 Config_opt, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `Material_values` (System.Double): Array of doubles of size 9 of material property values (see Remarks)
- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_count` (System.Int32): Number of configuration names
- `Config_names` (System.String): Array of configuration names of size Config_count

## Remarks

The material property values include color (R,G,B), reflectivity (ambient, diffuse, specular, shininess), transparency, and emission.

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

- `IModelDocExtension.GetMaterialPropertyValues`
- `IModelDocExtension.IGetMaterialPropertyValues`
- `IModelDocExtension.IRemoveMaterialProperty`
- `IModelDocExtension.RemoveMaterialProperty`
- `IModelDocExtension.SetMaterialPropertyValues`
