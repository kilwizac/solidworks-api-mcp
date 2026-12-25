---
type: method
interface: IBomTableAnnotation
member: ApplySavedSortScheme
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [dimensions, file-io]
---

# IBomTableAnnotation.ApplySavedSortScheme

Sorts this BOM table using the sort data that was previously saved in the table.

## Signature

```csharp
System.Boolean ApplySavedSortScheme(BomTableSortData SortData)
```

## Parameters

- `SortData` (BomTableSortData): IBomTableSortData

## Return Value

True if BOM table is successfully sorted, false if not

## Remarks

Before calling this method, you must:
1. Set IBomTableSortData::SaveCurrentSortParameters to true to indicate that the sort settings should be saved in the BOM table in the drawing.
2. IBomTableAnnotation::Sort to actually save the sort settings in the BOM table in the drawing.
3. IBomTableAnnotation::GetBomTableSortData to populate SortData.

See Sorting Tables for more information.

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Sort Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Sort_Table_Example_VB.htm)
- [Sort Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Sort_Table_Example_VBNET.htm)
- [Sort Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Sort_Table_Example_CSharp.htm)
