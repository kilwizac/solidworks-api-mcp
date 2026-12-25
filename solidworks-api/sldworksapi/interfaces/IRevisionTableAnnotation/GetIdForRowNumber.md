---
type: method
interface: IRevisionTableAnnotation
member: GetIdForRowNumber
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# IRevisionTableAnnotation.GetIdForRowNumber

Gets the revision ID for the specified row number.

## Signature

```csharp
System.Int32 GetIdForRowNumber(System.Int32 RowIndex)
```

## Parameters

- `RowIndex` (System.Int32): 0-based index for this row number

## Return Value

Revision ID

## Remarks

This method is useful when working with a row via the ITableAnnotation object.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRevisionTableAnnotation.AddRevision`
- `IRevisionTableAnnotation.DeleteRevision`
- `IRevisionTableAnnotation.GetRevisionForId`
- `IRevisionTableAnnotation.GetRowNumberForId`
- `IRevisionTableAnnotation.CurrentRevision`
