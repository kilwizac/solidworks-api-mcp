---
type: method
interface: IRevisionTableAnnotation
member: GetRevisionSymbols
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# IRevisionTableAnnotation.GetRevisionSymbols

Gets the revision symbols associated with the specified revision ID.

## Signature

```csharp
System.Object GetRevisionSymbols(System.Int32 RevisionId)
```

## Parameters

- `RevisionId` (System.Int32): Revision ID

## Return Value

Array of revision symbols

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IRevisionTableAnnotation.GetRevisionSymbolCount`
- `IRevisionTableAnnotation.IGetRevisionSymbols`
- `IRevisionTableAnnotation.CurrentRevision`
