---
type: method
interface: IRenamedDocumentReferences
member: AddSearchFolder
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
---

# IRenamedDocumentReferences.AddSearchFolder

Adds the specified folder in which to search for documents whose references to update.

## Signature

```csharp
System.Boolean AddSearchFolder(System.String Folder)
```

## Parameters

- `Folder` (System.String): Folder in which to search for documents whose references to update

## Return Value

True if the specified folder is added to the search, false if not

## Remarks

This method is only available if IRenamedDocumentReferences::UpdateWhereUsedReferences is true.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IRenamedDocumentReferences.RemoveSearchFolder`
- `IRenamedDocumentReferences.IncludeFileLocations`
- `IRenamedDocumentReferences.GetSearchPath`
