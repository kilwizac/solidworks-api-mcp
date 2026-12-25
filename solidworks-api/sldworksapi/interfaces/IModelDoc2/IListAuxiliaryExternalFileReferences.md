---
type: method
interface: IModelDoc2
member: IListAuxiliaryExternalFileReferences
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.IListAuxiliaryExternalFileReferences

Gets the names of auxiliary external file references for this model.

## Signature

```csharp
void IListAuxiliaryExternalFileReferences(System.Int32 NumRefs, out System.String Feature, out System.String ExternalFileName)
```

## Parameters

- `NumRefs` (System.Int32): Number of external references
- `Feature` (System.String): Array of size NumRefs containing the names of features that include auxiliary external references
- `ExternalFileName` (System.String): Array of size NumRefs containing the names of the auxiliary external files

## Remarks

Call IModelDoc2::ListAuxiliaryExtenalFileReferencesCount before calling of this method to determine the size of the arrays.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.ListAuxiliaryExternalFileReferences`
- `IModelDocExtension.IListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferences`
- `IModelDoc2.ListAuxiliaryExternalFileReferencesCount`
- `IModelDoc2.LockAllExternalReferences`
