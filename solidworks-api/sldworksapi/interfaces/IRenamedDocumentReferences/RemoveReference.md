---
type: method
interface: IRenamedDocumentReferences
member: RemoveReference
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
---

# IRenamedDocumentReferences.RemoveReference

Removes the specified reference from the list of references to update.

## Signature

```csharp
System.Boolean RemoveReference(System.String Reference)
```

## Parameters

- `Reference` (System.String): Pathname of the reference to the renamed document to remove

## Return Value

True if the reference to the renamed document is removed, false if not

## Remarks

This method is only available if IRenamedDocumentReferences::UpdateWhereUsedReferences is true.

Removing a reference results in that reference referencing the old file name of the document and not the new name of the document.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0
