---
type: method
interface: IModelDocExtension
member: IListExternalFileReferences
returns: void
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [core, file-io, ui]
---

# IModelDocExtension.IListExternalFileReferences

Gets the names and statuses of the external file references on this part or assembly.

## Signature

```csharp
void IListExternalFileReferences(System.Int32 NumRefs, out System.String ModelPathName, out System.String CompPathName, out System.String Feature, out System.String DataType, out System.Int32 Status, out System.String RefEntity, out System.String FeatComp, out System.Int32 ConfigOption, out System.String ConfigName)
```

## Parameters

- `NumRefs` (System.Int32): Number of external references
- `ModelPathName` (System.String):

  - in-process, unmanaged C++: Pointer to an array of path names of documents of size NumRefs

  - VBA, VB.NET, C#, and C++/CLI: Not supported
- `CompPathName` (System.String):

  - in-process, unmanaged C++: Pointer to an array of path names of referenced components of size NumRefs

  - VBA, VB.NET, C#, and C++/CLI: Not supported
- `Feature` (System.String):

  - in-process, unmanaged C++: Pointer to an array of in-context items (sketches, features, and so on) of size NumRefs

  - VBA, VB.NET, C#, and C++/CLI: Not supported
- `DataType` (System.String):

  - in-process, unmanaged C++: Pointer to an array of the type data used to create the items (converted edge or face, converted or offset sketch entity, body, and so on) of size NumRefs

  - VBA, VB.NET, C#, and C++/CLI: Not supported
- `Status` (System.Int32):

  - in-process, unmanaged C++: Array of statuses of the external references as defined in swExternalReferenceStatus_e

  - VBA, VB.NET, C#, and C++/CLI: Not supported
- `RefEntity` (System.String):

  - in-process, unmanaged C++: Pointer to an array of actual items being used and the names of the documents that contain the items of size NumRefs

  - VBA, VB.NET, C#, and C++/CLI: Not supported
- `FeatComp` (System.String):

  - in-process, unmanaged C++: Pointer to an array of the names of the components in which the affected features exist of size NumRefs; this information is only displayed when one or more RefEntity is in a different component in an assembly and does not apply to derived parts
  - VBA, VB.NET, C#, and C++/CLI: Not supported
- `ConfigOption` (System.Int32): Configuration option as defined by swExternalFileReferencesConfig_e
- `ConfigName` (System.String): Name of the configuration when configOption is swExternalFileReferencesNamedConfig

## Remarks

Before calling this method, call IModelDocExtension::ListExternalFileReferencesCount to specify NumRefs.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IModelDocExtension.ListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferencesCount`
- `IModelDocExtension.UpdateExternalFileReferences`
- `IModelDoc2.BreakAllExternalReferences`
- `IModelDoc2.IListAuxiliaryExternalFileReferences`
- `IModelDoc2.ListAuxiliaryExternalFileReferences`
- `IModelDoc2.ListAuxiliaryExternalFileReferencesCount`
- `IModelDoc2.LockAllExternalReferences`
