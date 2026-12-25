---
type: method
interface: IFeature
member: UpdateExternalFileReferences
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [features, file-io]
---

# IFeature.UpdateExternalFileReferences

Updates the external file references on this model.

## Signature

```csharp
void UpdateExternalFileReferences(System.Int32 ConfigOption, System.String ConfigName, System.Int32 UpdateStatus)
```

## Parameters

- `ConfigOption` (System.Int32): Configuration options as defined by swExternalFileReferencesConfig_e
- `ConfigName` (System.String): Name of configuration; required when ConfigOption set to swExternalFileReferencesNamedConfig
- `UpdateStatus` (System.Int32): Update status option as defined byswExternalFileReferencesUpdate_e

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IFeature.IListExternalFileReferences2`
- `IFeature.ListExternalFileReferences2`
- `IFeature.ListExternalFileReferencesCount`
- `IComponent2.IListExternalFileReferences2`
- `IComponent2.ListExternalFileReferences`
- `IComponent2.RemoveMaterialProperty2`
- `IComponent2.UpdateExternalFileReferences`
- `IModelDocExtension.IListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferencesCount`
- `IModelDocExtension.UpdateExternalFileReferences`
