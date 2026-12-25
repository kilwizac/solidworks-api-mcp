---
type: method
interface: ITableAnnotation
member: Merge
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.Merge

Merges the display of this table.

## Signature

```csharp
System.Boolean Merge(System.Int32 Where)
```

## Parameters

- `Where` (System.Int32): Merge the display of this table as defined in swTableMergeLocations_e

## Return Value

True if the merge is successful, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `ITableAnnotation.IsCellMerged`
- `ITableAnnotation.MergeCells`
- `ITableAnnotation.GetSplitInformation`
- `ITableAnnotation.Split`
- `ITableAnnotation.UnmergeCells`
