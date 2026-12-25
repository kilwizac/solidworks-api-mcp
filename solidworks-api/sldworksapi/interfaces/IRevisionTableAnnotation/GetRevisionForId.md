---
type: method
interface: IRevisionTableAnnotation
member: GetRevisionForId
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# IRevisionTableAnnotation.GetRevisionForId

Gets the revision text for the specified revision ID.

## Signature

```csharp
System.String GetRevisionForId(System.Int32 RevisionId)
```

## Parameters

- `RevisionId` (System.Int32): Revision ID

## Return Value

Revision text

## Remarks

Call IRevisionTableAnnotation::GetIdForRowNumber to get the revision ID for the row in which the revision text exists.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRevisionTableAnnotation.AddRevision`
- `IRevisionTableAnnotation.DeleteRevision`
- `IRevisionTableAnnotation.GetRowNumberForId`
- `IRevisionTableAnnotation.CurrentRevision`
