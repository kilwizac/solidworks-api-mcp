---
type: method
interface: IBomTableAnnotation
member: Sort
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
---

# IBomTableAnnotation.Sort

Sorts this BOM table using the specified sorting data.

## Signature

```csharp
System.Boolean Sort(BomTableSortData SortData)
```

## Parameters

- `SortData` (BomTableSortData): IBomTableSortData

## Return Value

True if sorted successfully, false if not

## Remarks

Before calling this method, call IBomTableAnnotation::GetBomTableSortData to populate SortData.

See Sorting Tables for more information.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Sort Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Sort_Table_Example_CSharp.htm)
- [Sort Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Sort_Table_Example_VBNET.htm)
- [Sort Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Sort_Table_Example_VB.htm)

## See Also

- `IBomTableAnnotation.ApplySavedSortScheme`
