---
type: method
interface: IComponent2
member: UpdateExternalFileReferences
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies, file-io]
---

# IComponent2.UpdateExternalFileReferences

Updates the external file references of this model.

## Signature

```csharp
void UpdateExternalFileReferences(System.Int32 ConfigOption, System.String ConfigName, System.Int32 UpdateStatus)
```

## Parameters

- `ConfigOption` (System.Int32): Configuration option as defined swExternalFileReferencesConfig_e
- `ConfigName` (System.String): Name of configuration; required when ConfigOption set to swExternalFileReferencesNamedConfig
- `UpdateStatus` (System.Int32): Update status option as defined by swExternalFileReferencesUpdate_e

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IComponent2.IListExternalFileReferences2`
- `IComponent2.ListExternalFileReferences2`
- `IFeature.IListExternalFileReferences2`
- `IFeature.ListExternalFileReferences2`
- `IFeature.UpdateExternalFileReferences`
- `IModelDocExtension.IListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferences`
- `IModelDocExtension.UpdateExternalFileReferences`
