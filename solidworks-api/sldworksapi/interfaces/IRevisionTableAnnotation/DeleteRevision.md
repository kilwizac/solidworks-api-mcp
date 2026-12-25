---
type: method
interface: IRevisionTableAnnotation
member: DeleteRevision
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# IRevisionTableAnnotation.DeleteRevision

Deletes a revision from this revision table.

## Signature

```csharp
System.Boolean DeleteRevision(System.Int32 RevisionId, System.Boolean DeleteSymbols)
```

## Parameters

- `RevisionId` (System.Int32): Revision ID
- `DeleteSymbols` (System.Boolean): True to delete all associated symbols, false to not

## Return Value

True if revision ID is deleted, false if not

## Remarks

This method deletes the row in which the revision ID exists.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRevisionTableAnnotation.AddRevision`
- `IRevisionTableAnnotation.GetIdForRowNumber`
- `IRevisionTableAnnotation.GetRevisionForId`
- `IRevisionTableAnnotation.GetRowNumberForId`
- `IRevisionTableAnnotation.CurrentRevision`
