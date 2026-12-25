---
type: method
interface: IFace2
member: RemoveMaterialProperty2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents, geometry]
---

# IFace2.RemoveMaterialProperty2

Removes the material property values from this face.

## Signature

```csharp
System.Boolean RemoveMaterialProperty2(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration option as defined in swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configuration names

## Return Value

True if material property values are removed, false if not

## Remarks

This method is intended to be used on faces with changed material properties, for example, color.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IFace2.IRemoveMaterialProperty2`
- `IFace2.IMaterialPropertyValues`
- `IFace2.MaterialPropertyValues`
- `IFace2.GetMaterialPropertyValues2`
- `IFace2.IGetMaterialPropertyValues2`
- `IFace2.ISetMaterialPropertyValues2`
- `IFace2.SetMaterialPropertyValues2`
- `IComponent2.IRemoveMaterialProperty2`
- `IComponent2.RemoveMaterialProperty2`
- `IFeature.IRemoveMaterialProperty2`
- `IFeature.RemoveMaterialProperty2`
- `IModelDocExtension.IRemoveMaterialProperty`
- `IModelDocExtension.RemoveMaterialProperty`
- `IFace2.HasMaterialPropertyValues`
