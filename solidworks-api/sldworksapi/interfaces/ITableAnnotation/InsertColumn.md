---
type: method
interface: ITableAnnotation
member: InsertColumn
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2004 SP0
categories: [dimensions]
---

# ITableAnnotation.InsertColumn

Obsolete. Superseded by ITableAnnnotation::InsertColumn2.

## Signature

```csharp
System.Boolean InsertColumn(System.Int32 Where, System.Int32 Index, System.String Name)
```

## Parameters

- `Where` (System.Int32): Where to insert the column as specified in swTableItemInsertPosition_e
- `Index` (System.Int32): Index of the column where to insert the new column
- `Name` (System.String): Column name

## Return Value

True if column is inserted successfully, false if not

## Remarks

The index for both rows and columns is 0-based.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Insert Part Number Column in BOM Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Part_Number_Column_in_BOM_Table_Example_CSharp.htm)
- [Insert Part Number Column in BOM Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Part_Number_Column_in_BOM_Table_Example_VBNET.htm)
- [Insert Part Number Column in BOM Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Part_Number_Column_in_BOM_Table_Example_VB.htm)
