---
type: method
interface: ITableAnnotation
member: GetColumnType3
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# ITableAnnotation.GetColumnType3

Gets the type and property data for the specified BOM table column.

## Signature

```csharp
System.Int32 GetColumnType3(System.Int32 Index, System.Boolean IncludeHidden, out System.Object PropertyData, out System.Int32 Status)
```

## Parameters

- `Index` (System.Int32): 0-based index of the column whose type to get
- `IncludeHidden` (System.Boolean): True to include hidden columns in Index, false to not
- `PropertyData` (System.Object): Property data specific to the type of column (see Remarks)
- `Status` (System.Int32): Return code as defined in swColumnTypeStatus_e

## Return Value

Type of column as defined in swTableColumnTypes_e

## Remarks

PropertyData varies by the type of column. See the Remarks in ITableAnnotation::SetColumnType3.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Get and Set BOM Column Types and Cell Equations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Column_Types_and_Cell_Equations_Example_VB.htm)

## See Also

- `ITableAnnotation.GetCellEquation`
