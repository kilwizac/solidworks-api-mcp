---
type: method
interface: ITableAnnotation
member: SetColumnType3
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [dimensions]
---

# ITableAnnotation.SetColumnType3

Sets the type and property data for the specified BOM table column.

## Signature

```csharp
System.Int32 SetColumnType3(System.Int32 Index, System.Int32 ColumnType, System.Boolean IncludeHidden, System.Object PropertyData)
```

## Parameters

- `Index` (System.Int32): 0-based index of the column whose type to set
- `ColumnType` (System.Int32): Type of column as defined in swTableColumnTypes_e (see Remarks)
- `IncludeHidden` (System.Boolean): True to include hidden columns in Index, false to not
- `PropertyData` (System.Object): Property data specific to ColumnType (see Remarks)

## Return Value

Return code as defined in swColumnTypeStatus_e

## Remarks

PropertyData specifies the column title and contents.

| If ColumnType is set to swTableColumnTypes_e.... | Then Set PropertyData with... |
|---|---|
| swBomTableColumnType_CustomProperty | Valid property name* |
| swBomTableColumnType_UnitOfMeasure | Valid property name* |
| swBomTableColumnType_Equation | Equation string |
| swBomTableColumnType_ComponentReference | Null or Nothing |
| swBomTableColumnType_ToolboxProperty | Property as defined in swToolBoxPropertyName_e |
| swBomTableColumnType_CutListProperties (valid only for sheetmetal parts) | Valid cutlist property name* |
| swBomTableColumnType_ItemNumber | Array of four values {Start_Item_Int, Increment_Int, Order_balloons_and_BOM_to_follow_assembly_order_Bool, Do_not_change_BOM_item_number_Bool} |
| swBomTableColumnType_PartNumber | True to use title summary, false to not |

* Note: To get the valid property names for a given column type, open a part in SOLIDWORKS and add a BOM table to it. Right-click a column and select Insert > Column Right. In the popup, select the column type of interest in the first dropdown. Inspect the contents of the second dropdown to see the valid property names for the column type.

When you set a column type, the title is automatically changed to match that column type. If you change the column type to custom property, you must set the column title using ITableAnnotation::SetColumnTitle2.

This method is consistent with the SOLIDWORKS Design user interface where you cannot add, delete, or replace the Quantity type column in a BOM table.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Get and Set BOM Column Types and Cell Equations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Column_Types_and_Cell_Equations_Example_VB.htm)

## See Also

- `ITableAnnotation.GetColumnType3`
- `ITableAnnotation.SetCellEquation`
