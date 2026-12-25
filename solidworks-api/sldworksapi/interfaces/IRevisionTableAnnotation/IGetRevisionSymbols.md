---
type: method
interface: IRevisionTableAnnotation
member: IGetRevisionSymbols
returns: Note
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# IRevisionTableAnnotation.IGetRevisionSymbols

Gets the revision symbols associated with the specified revision ID.

## Signature

```csharp
Note IGetRevisionSymbols(System.Int32 RevisionId, System.Int32 Count)
```

## Parameters

- `RevisionId` (System.Int32): Revision ID
- `Count` (System.Int32): Number of revision symbols

## Return Value

- in-process, unmanaged C++: Pointer to an array of revision symbols

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IRevisionTableAnnotation::GetRevisionSymbolCount before calling this method to get the value of Count.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRevisionTableAnnotation.GetRevisionSymbols`
- `IRevisionTableAnnotation.CurrentRevision`
