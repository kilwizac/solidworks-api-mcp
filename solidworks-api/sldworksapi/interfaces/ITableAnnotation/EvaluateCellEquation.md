---
type: method
interface: ITableAnnotation
member: EvaluateCellEquation
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# ITableAnnotation.EvaluateCellEquation

Solves the specified equation in the specified cell of this BOM table.

## Signature

```csharp
System.Int32 EvaluateCellEquation(System.Int32 Row, System.Int32 Column, System.Boolean IncludeHidden, System.String Equation, out System.String SolvedValue)
```

## Parameters

- `Row` (System.Int32): 0-based index of the row
- `Column` (System.Int32): 0-based index of the column
- `IncludeHidden` (System.Boolean): True to include hidden rows and columns in the Row and Column indexes, false to not
- `Equation` (System.String): Equation to solve; empty string to remove an equation
- `SolvedValue` (System.String): Value of solved Equation

## Return Value

Return code as defined in swCellEquationStatus_e

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Get and Set BOM Column Types and Cell Equations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Column_Types_and_Cell_Equations_Example_VB.htm)

## See Also

- `ITableAnnotation.GetCellEquation`
- `ITableAnnotation.SetCellEquation`
- `ITableAnnotation.GetColumnType3`
