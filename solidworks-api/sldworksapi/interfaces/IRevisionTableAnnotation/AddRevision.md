---
type: method
interface: IRevisionTableAnnotation
member: AddRevision
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# IRevisionTableAnnotation.AddRevision

Adds a revision to this revision table.

## Signature

```csharp
System.Int32 AddRevision(System.String Revision)
```

## Parameters

- `Revision` (System.String): Revision

## Return Value

Revision ID

## Availability

SOLIDWORKS 2004 SP0 and later

## Examples

- [IRevisionTableAnnotation](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IRevisionTableAnnotation.html)

## See Also

- `IRevisionTableAnnotation.GetRevisionForId`
- `IRevisionTableAnnotation.CurrentRevision`
- `IRevisionTableAnnotation.GetIdForRowNumber`
- `IRevisionTableAnnotation.GetRowNumberForId`
- `IRevisionTableAnnotation.DeleteRevision`
