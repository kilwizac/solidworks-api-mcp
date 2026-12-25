---
type: method
interface: IDrawingDoc
member: InsertTableAnnotation2
returns: TableAnnotation
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [core, dimensions, drawings, ui]
---

# IDrawingDoc.InsertTableAnnotation2

Inserts a table annotation in this drawing.

## Signature

```csharp
TableAnnotation InsertTableAnnotation2(System.Boolean UseAnchorPoint, System.Double X, System.Double Y, System.Int32 AnchorType, System.String TableTemplate, System.Int32 Rows, System.Int32 Columns)
```

## Parameters

- `UseAnchorPoint` (System.Boolean): True to anchor the table to the general table anchor point and ignore any coordinates specified for X and Y, or false to use the coordinates specified for X and Y
- `X` (System.Double): X coordinate to insert this table annotation
- `Y` (System.Double): Y coordinate to insert this table annotation
- `AnchorType` (System.Int32): Type of anchor as defined in swBOMConfigurationAnchorType_e (see Remarks)
- `TableTemplate` (System.String): Path and filename of the general table template to use (see Remarks)
- `Rows` (System.Int32): Number of rows in the table annotation
- `Columns` (System.Int32): Number of columns in the table annotation

## Return Value

Pointer to the ITableAnnotation object

## Remarks

| If TableTemplate is... | Then.. |
|---|---|
| A valid path and filename | AnchorType and Columns are ignored, and the information from the table template is used instead |
| Empty | General table is inserted based only on the other input arguments |

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Insert General Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_General_Table_Example_VB.htm)
- [Get General Table Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_General_Table_Feature_Example_CSharp.htm)
- [Get General Table Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_General_Table_Feature_Example_VBNET.htm)
- [Get General Table Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_General_Table_Feature_Example_VB.htm)

## See Also

- `IModelDocExtension.InsertGeneralTableAnnotation`
