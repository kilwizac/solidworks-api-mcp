---
type: method
interface: IModelDocExtension
member: RemoveMaterialProperty
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, ui]
---

# IModelDocExtension.RemoveMaterialProperty

Removes material properties from this model.

## Signature

```csharp
System.Boolean RemoveMaterialProperty(System.Int32 Config_opt, System.Object Config_names)
```

## Parameters

- `Config_opt` (System.Int32): Configuration options as defined by swInConfigurationOpts_e
- `Config_names` (System.Object): Array of configurations

## Return Value

True if material properties successfully removed, false if not

## Remarks

This method:
- is intended to be used on features that have a changed material property value, for example, color.
- does not remove material. To remove material, call IPartDoc::SetMaterialPropertyName2, passing an empty string to the Name parameter.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IModelDocExtension.GetMaterialPropertyValues`
- `IModelDocExtension.IGetMaterialPropertyValues`
- `IModelDocExtension.IRemoveMaterialProperty`
- `IModelDocExtension.ISetMaterialPropertyValues`
- `IModelDocExtension.SetMaterialPropertyValues`
- `IModelDocExtension.HasMaterialPropertyValues`
