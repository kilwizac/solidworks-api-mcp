---
type: method
interface: ITableAnnotation
member: GetColumnType2
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2018 SP0
categories: [dimensions]
---

# ITableAnnotation.GetColumnType2

Obsolete. Superseded by ITableAnnotation::GetColumnType3.

## Signature

```csharp
System.Int32 GetColumnType2(System.Int32 Index, System.Boolean IncludeHidden)
```

## Parameters

- `Index` (System.Int32): 0-based index indicating the column whose type to get
- `IncludeHidden` (System.Boolean): True to get the type of the hidden column, false to not

## Return Value

Type of column as defined by swTableColumnTypes_e

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## Examples

- [Insert Column in BOM Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Column_in_BOM_Table_Example_VB.htm)
- [Insert Column in BOM Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Column_in_BOM_Table_Example_VBNET.htm)
- [Insert Column in BOM Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Column_in_BOM_Table_Example_CSharp.htm)

## See Also

- `ITableAnnotation.SetColumnType2`
