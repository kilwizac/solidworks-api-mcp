---
type: method
interface: IModelDocExtension
member: BreakAllExternalFileReferences2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, file-io, ui]
---

# IModelDocExtension.BreakAllExternalFileReferences2

Breaks all external references and allows you to insert the features of the original part, or parts, if the external references are broken.

## Signature

```csharp
void BreakAllExternalFileReferences2(System.Boolean InsertFeatures)
```

## Parameters

- `InsertFeatures` (System.Boolean): True to insert the features of the original parts if the external references are broken, false to not

## Return Value

See ModelDocExtension::BreakAllExternalFileReferences2.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IModelDoc2.GetExternalReferenceName`
- `IModelDoc2.IListAuxiliaryExternalFileReferences`
- `IModelDoc2.ListAuxiliaryExternalFileReferences`
- `IModelDoc2.ListAuxiliaryExternalFileReferencesCount`
- `IModelDoc2.LockAllExternalReferences`
- `IModelDocExtension.ListExternalFileReferences`
- `IModelDocExtension.IListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferencesCount`
- `IModelDocExtension.UpdateExternalFileReferences`
