---
type: property
interface: IRevisionTableAnnotation
member: CurrentRevision
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
readonly: true
---

# IRevisionTableAnnotation.CurrentRevision

Gets the latest revision of this revision table annotation.

## Signature

```csharp
System.String CurrentRevision {get;}
```

## Return Value

Latest revision

## Remarks

Use IRevisionTableAnnotation::AddRevision to add a revision and get its revision ID.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

See the IRevisionTableAnnotation examples.

## See Also

- `IRevisionTableAnnotation.DeleteRevision`
- `IRevisionTableAnnotation.GetIdForRowNumber`
- `IRevisionTableAnnotation.GetRevisionForId`
- `IRevisionTableAnnotation.GetRowNumberForId`
