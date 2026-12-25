---
type: property
interface: IPartDoc
member: IMaterialPropertyValues
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, parts, ui]
readonly: false
---

# IPartDoc.IMaterialPropertyValues

Gets or sets a material's properties in the active configuration.

## Signature

```csharp
System.Double IMaterialPropertyValues {get; set;}
```

## Return Value

Array of doubles describing the material's values (see Remarks)

## Remarks

The material values include the color (R,G,B values), reflectivity (ambient, diffuse, specular, shininess), transparency and emission.

The format of the parameters or return values is an array of doubles as follows:

[ R, G, B, Ambient, Diffuse, Specular, Shininess, Transparency, Emission ]

To see a color change, you must:
1. Specify R, G, and B, each with a value between 0.0 and 1.0, inclusive. (These values are internally multiplied by 255.0 to determine the RGB color.)
2. Specify the reflectivity properties (Diffuse, Specular, Shininess (1.0 - Specular spread/Blurriness)), each with a value greater than 0.0 and less than or equal to 1.0.
3. Specify Ambient, Transparency and Emission, each with a value between 0.0 and 1.0, inclusive.
4. Refresh the graphics area after setting this property.

## See Also

- `IPartDoc.MaterialPropertyValues`
- `IPartDoc.MaterialUserName`
- `IPartDoc.MaterialIdName`
- `IPartDoc.SetMaterialVisualProperties`
- `IPartDoc.SetMaterialPropertyName2`
- `IPartDoc.GetMaterialVisualProperties`
- `IPartDoc.GetMaterialPropertyName2`
