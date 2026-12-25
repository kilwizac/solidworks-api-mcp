---
type: method
interface: IRevisionTableAnnotation
member: GetRevisionSymbolCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# IRevisionTableAnnotation.GetRevisionSymbolCount

Gets the number of revision symbols associated with the specified revision ID.

## Signature

```csharp
System.Int32 GetRevisionSymbolCount(System.Int32 RevisionId)
```

## Parameters

- `RevisionId` (System.Int32): Revision ID

## Return Value

Number of revision symbols for this revision ID

## Remarks

Call this method before calling IRevisionTableAnnotation::IGetRevisionSymbols to get the size of the array for that method.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRevisionTableAnnotation.GetRevisionSymbols`
- `IRevisionTableAnnotation.IGetRevisionSymbols`
- `IRevisionTableAnnotation.CurrentRevision`
