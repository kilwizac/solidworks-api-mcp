---
type: method
interface: IRevisionTableAnnotation
member: GetRowNumberForId
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# IRevisionTableAnnotation.GetRowNumberForId

Gets the row number in the table for the specified revision ID.

## Signature

```csharp
System.Int32 GetRowNumberForId(System.Int32 RevisionId)
```

## Parameters

- `RevisionId` (System.Int32): Revision ID

## Return Value

Row number in the table for this revision ID

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRevisionTableAnnotation.AddRevision`
- `IRevisionTableAnnotation.DeleteRevision`
- `IRevisionTableAnnotation.GetIdForRowNumber`
- `IRevisionTableAnnotation.GetRevisionForId`
- `IRevisionTableAnnotation.CurrentRevision`
