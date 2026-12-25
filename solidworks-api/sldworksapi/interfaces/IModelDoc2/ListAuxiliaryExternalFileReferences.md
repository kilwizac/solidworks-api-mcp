---
type: method
interface: IModelDoc2
member: ListAuxiliaryExternalFileReferences
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.ListAuxiliaryExternalFileReferences

Gets the names of auxiliary external file references for this model.

## Signature

```csharp
void ListAuxiliaryExternalFileReferences(out System.Object Feature, out System.Object ExternalFileName)
```

## Parameters

- `Feature` (System.Object): Array containing the names of features that include auxiliary external references
- `ExternalFileName` (System.Object): Array containing the names of the auxiliary external files

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.ListAuxiliaryExternalFileReferencesCount`
- `IModelDoc2.IListAuxiliaryExternalFileReferences`
- `IModelDoc2.LockAllExternalReferences`
- `IModelDocExtension.ListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferencesCount`
- `IModelDocExtension.IListExternalFileReferences`
- `IFeatureManager.InsertMacroFeature3`
