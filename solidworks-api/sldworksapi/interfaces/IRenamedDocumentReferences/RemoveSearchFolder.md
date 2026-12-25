---
type: method
interface: IRenamedDocumentReferences
member: RemoveSearchFolder
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
---

# IRenamedDocumentReferences.RemoveSearchFolder

Removes the specified folder in which to search for documents whose references to update.

## Signature

```csharp
System.Boolean RemoveSearchFolder(System.String Folder)
```

## Parameters

- `Folder` (System.String): Folder in which to search for documents whose references to update

## Return Value

True if the specified folder is removed from the search, false if not

## Remarks

This method is only available if IRenamedDocumentReferences::UpdateWhereUsedReferences is true.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IRenamedDocumentReferences.AddSearchFolder`
- `IRenamedDocumentReferences.GetSearchPath`
- `IRenamedDocumentReferences.IncludeFileLocations`
