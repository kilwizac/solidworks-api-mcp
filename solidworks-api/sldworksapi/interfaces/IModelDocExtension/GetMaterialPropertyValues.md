---
type: method
interface: IModelDocExtension
member: GetMaterialPropertyValues
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, ui]
---

# IModelDocExtension.GetMaterialPropertyValues

Gets the material properties for this model document.

## Signature

```csharp
System.Object GetMaterialPropertyValues(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration options as defined by swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names for this component

## Return Value

Array of material values for this component (see Remarks)

## Remarks

The material values returned include the face color (R,G,B values), reflectivity (ambient, diffuse, specular, shininess), transparency, and emission.

The format of material_values is an array of doubles:

[ R, G, B, Ambient, Diffuse, Specular, Shininess, Transparency, Emission ]

Valid values are from 0 to 1 for all variables. If material_values is all -1 values, then material property values were not assigned to the feature. Therefore, the feature will have the default properties in the user interface.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IModelDocExtension.IGetMaterialPropertyValues`
- `IModelDocExtension.RemoveMaterialProperty`
- `IModelDocExtension.IRemoveMaterialProperty`
- `IModelDocExtension.SetMaterialPropertyValues`
- `IModelDocExtension.ISetMaterialPropertyValues`
- `IModelDocExtension.HasMaterialPropertyValues`
