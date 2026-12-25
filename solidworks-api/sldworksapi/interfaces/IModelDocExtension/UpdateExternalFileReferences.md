---
type: method
interface: IModelDocExtension
member: UpdateExternalFileReferences
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, file-io, ui]
---

# IModelDocExtension.UpdateExternalFileReferences

Updates the external files references on this model.

## Signature

```csharp
void UpdateExternalFileReferences(System.Int32 ConfigOption, System.String ConfigName, System.Int32 UpdateStatus)
```

## Parameters

- `ConfigOption` (System.Int32): Configuration options as defined by swExternalFileReferencesConfig_e
- `ConfigName` (System.String): Name of configuration; required when configOption set to swExternalFileReferencesNamedConfig
- `UpdateStatus` (System.Int32): Update status option as defined by swExternalFileReferencesUpdate_e

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IModelDocExtension.ListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferencesCount`
- `IModelDocExtension.IListExternalFileReferences`
- `IModelDoc2.BreakAllExternalReferences`
- `IModelDoc2.IListAuxiliaryExternalFileReferences`
- `IModelDoc2.ListAuxiliaryExternalFileReferences`
- `IModelDoc2.ListAuxiliaryExternalFileReferencesCount`
- `IModelDoc2.LockAllExternalReferences`
