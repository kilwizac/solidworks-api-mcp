---
type: method
interface: IModelDocExtension
member: InsertGeneralTableAnnotation
returns: TableAnnotation
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [core, dimensions, ui]
---

# IModelDocExtension.InsertGeneralTableAnnotation

Inserts the a general table annotation in this model document.

## Signature

```csharp
TableAnnotation InsertGeneralTableAnnotation(System.Boolean UseAnchorPoint, System.Double X, System.Double Y, System.Int32 AnchorType, System.String TableTemplate, System.Int32 Rows, System.Int32 Columns)
```

## Parameters

- `UseAnchorPoint` (System.Boolean): True to anchor the table by AnchorType and ignore any coordinates specified by X and Y, false to use the coordinates specified by X and Y
- `X` (System.Double): X coordinate of this table annotation
- `Y` (System.Double): Y coordinate of this table annotation
- `AnchorType` (System.Int32): Type of anchor as defined in swBOMConfigurationAnchorType_e; valid only if UseAnchorPoint is true and TableTemplate is empty (see Remarks)
- `TableTemplate` (System.String): Path and file name of the general table template to use (see Remarks)
- `Rows` (System.Int32): Number of rows in the table annotation; valid only if TableTemplate is empty (see Remarks)
- `Columns` (System.Int32): Number of columns in the table annotation; valid only if TableTemplate is empty (see Remarks)

## Return Value

ITableAnnotation

## Remarks

| If TableTemplate is... | Then.. |
|---|---|
| A valid path and file name | AnchorType, Rows, and Columns are ignored, and a general table based on TableTemplate is inserted |
| Empty | General table based only on all of the specified parameters, except TableTemplate, is inserted |

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

- [Insert General Table in Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_General_Table_in_Part_Example_VB.htm)
- [Insert General Table in Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_General_Table_in_Part_Example_VBNET.htm)
- [Insert General Table in Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_General_Table_in_Part_Example_CSharp.htm)

## See Also

- `IDrawingDoc.InsertTableAnnotation2`
- `IModelDocExtension.InsertBomTable3`
- `IModelDocExtension.InsertTitleBlockTable`
- `IModelDocExtension.GetGeneralTableAnnotation`
