---
type: method
interface: IBody2
member: RemoveMaterialProperty
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents, geometry]
---

# IBody2.RemoveMaterialProperty

Removes the material property values (e.g., color) from the body in the specified configurations in parts and assemblies.

## Signature

```csharp
System.Boolean RemoveMaterialProperty(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Remove Material Properties from Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Remove_Material_From_Bodies_Example_CSharp.htm)
- [Remove Material Properties from Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Remove_Material_From_Bodies_Example_VBNET.htm)
- [Remove Material Properties from Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Remove_Material_From_Bodies_Example_VB.htm)

## See Also

- `IBody2.IRemoveMaterialProperty`
- `IBody2.IGetMaterialPropertyValuesForFace`
- `IBody2.IMaterialPropertyValues2`
- `IBody2.MaterialPropertyValues2`
- `IBody2.GetMaterialIdName2`
- `IBody2.GetMaterialPropertyName`
- `IBody2.GetMaterialUserName2`
- `IBody2.SetMaterialIdName2`
- `IBody2.SetMaterialProperty`
- `IBody2.SetMaterialUserName2`
- `IBody2.HasMaterialPropertyValues`
