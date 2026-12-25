---
type: method
interface: IModelDoc2
member: ListAuxiliaryExternalFileReferencesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, file-io, ui]
---

# IModelDoc2.ListAuxiliaryExternalFileReferencesCount

Gets the number of auxiliary external file references for this model.

## Signature

```csharp
System.Int32 ListAuxiliaryExternalFileReferencesCount()
```

## Return Value

Number of auxiliary file references

## Remarks

Call this method before calling IModelDoc2::IListAuxiliaryExternalFileReferences.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.ListAuxiliaryExternalFileReferences`
- `IModelDoc2.LockAllExternalReferences`
- `IModelDocExtension.IListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferences`
- `IModelDocExtension.ListExternalFileReferencesCount`
