---
type: interface
interface: IPunchTable
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings]
---

# IPunchTable

Allows access to punch table information and values.

## Remarks

Punch tables contain information about the punches that are created by forming tools in sheet metal parts. A punch table contains the following information about pre-selected punches:

| Column | Description |
|---|---|
| TAG | Datum tag added to each punch in the flat pattern view |
| PUNCH ID | Property of the forming tool or library feature |
| X Location | Distance from the x-axis to the point of insertion of the forming tool in the flat pattern view |
| Y Location | Distance from the y-axis to the point of insertion of the forming tool in the flat pattern view |
| ANGLE | Angle between the x-axis and the forming tool |
| QUANTITY | Number of times that the forming tool is used in the flat pattern view |

## Examples

- [Insert Punch Table (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_CSharp.htm)
- [Insert Punch Table (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_VBNET.htm)
- [Insert Punch Table (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Punch_Table_Example_VB.htm)

## See Also

- `IPunchTableAnnotation`
- `ITableAnnotation`

## Accessors

- `IPunchTableAnnotation.PunchTable`
