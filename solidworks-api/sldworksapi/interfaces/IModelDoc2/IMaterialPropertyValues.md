---
type: property
interface: IModelDoc2
member: IMaterialPropertyValues
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
readonly: false
---

# IModelDoc2.IMaterialPropertyValues

Gets or sets a material's properties in the active configuration.

## Signature

```csharp
System.Double IMaterialPropertyValues {get; set;}
```

## Return Value

Array of 9 doubles describing the material's values (see Remarks)

## Remarks

The format of the return values is an array of doubles:

[ R, G, B, Ambient, Diffuse, Specular, Shininess, Transparency, Emission ]

To see a color change, you must:
1. Specify R, G, and B, each with a value between 0.0 and 1.0, inclusive. (These values are internally multiplied by 255.0 to determine the RGB color.)
2. Specify the reflectivity properties (Diffuse, Specular, Shininess (1.0 - Specular spread/Blurriness)), each with a value greater than 0.0 and less than or equal to 1.0.
3. Specify Ambient, Transparency and Emission, each with a value between 0.0 and 1.0, inclusive.
4. Refresh the graphics area after setting this property.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDocExtension.GetMaterialPropertyValues`
- `IModelDocExtension.IGetMaterialPropertyValues`
- `IModelDocExtension.IRemoveMaterialProperty`
- `IModelDocExtension.RemoveMaterialProperty`
- `IModelDocExtension.SetMaterialPropertyValues`
- `IModelDocExtension.ISetMaterialPropertyValues`
- `IModelDoc2.MaterialPropertyValues`
- `IModelDoc2.MaterialUserName`
- `IModelDoc2.MaterialIdName`
