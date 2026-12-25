---
type: method
interface: IFeature
member: IGetMaterialPropertyValues2
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features]
---

# IFeature.IGetMaterialPropertyValues2

Gets the material property values for this feature in the specified configurations.

## Signature

```csharp
System.Double IGetMaterialPropertyValues2(System.Int32 Config_opt, System.Int32 Config_count, ref System.String Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration options as defined by swInConfigurationOpts_e
- `Config_count` (System.Int32): Number of configurations
- `Config_names` (System.String): Array of configuration names of size Config_count

## Return Value

- in-process, unmanaged C++: Pointer to an array of doubles (see Remarks)

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

The material values returned include the face color (R,G,B values), reflectivity (ambient, diffuse, specular, shininess), transparency, and emission. Valid values are between 0.0 and 1.0, inclusive, for all material properties. If a return value is -1, then that material property was not set for this feature.

If you set Config_opt to swThisConfiguration or swAllConfiguration, then Config_names is ignored.

The format of the returned array:

[ R, G, B, Ambient, Diffuse, Specular, Shininess, Transparency, Emission ] * Config_count

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IFeature.GetMaterialPropertyValues2`
- `IFeature.IRemoveMaterialProperty2`
- `IFeature.ISetMaterialPropertyValues2`
- `IFeature.RemoveMaterialProperty2`
- `IFeature.SetMaterialPropertyValues2`
