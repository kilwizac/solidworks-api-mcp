---
type: method
interface: IWeldmentCutListAnnotation
member: Sort
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2012 SP0
categories: [dimensions]
---

# IWeldmentCutListAnnotation.Sort

Sorts this weldment cut list by the specified column in the specified sorting direction.

## Signature

```csharp
System.Boolean Sort(System.Int32 ColumnIndex, System.Boolean SortAscending)
```

## Parameters

- `ColumnIndex` (System.Int32): 0-based index of column to sort by (see Remarks)
- `SortAscending` (System.Boolean): True to sort ascending, false to sort descending

## Return Value

True if sorted successfully, false if not

## Remarks

Weldment cut lists must be sorted by any column except Item Number.

See Sorting Tables for more information.

## Availability

SOLIDWORKS 2012 FCS, Revision Number 20.0

## Examples

- [Sort Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Sort_Table_Example_VB.htm)
- [Sort Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Sort_Table_Example_VBNET.htm)
- [Sort Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Sort_Table_Example_CSharp.htm)
