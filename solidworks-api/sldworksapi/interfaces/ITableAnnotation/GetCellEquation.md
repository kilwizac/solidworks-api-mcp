---
type: method
interface: ITableAnnotation
member: GetCellEquation
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# ITableAnnotation.GetCellEquation

Gets the equation and its solved value for the specified row and column of this BOM table.

## Signature

```csharp
System.String GetCellEquation(System.Int32 Row, System.Int32 Column, System.Boolean IncludeHidden, out System.String SolvedValue, out System.Int32 Status)
```

## Parameters

- `Row` (System.Int32): 0-based index of the row, -1 to get the column equation
- `Column` (System.Int32): 0-based index of the column
- `IncludeHidden` (System.Boolean): True to include hidden rows and columns in the Row and Column indexes, false to not
- `SolvedValue` (System.String): Evaluated equation
- `Status` (System.Int32): Return code as defined in swCellEquationStatus_e

## Return Value

Equation

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Get and Set BOM Column Types and Cell Equations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Column_Types_and_Cell_Equations_Example_VB.htm)

## See Also

- `ITableAnnotation.SetCellEquation`
- `ITableAnnotation.EvaluateCellEquation`
- `ITableAnnotation.GetColumnType3`
