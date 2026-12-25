---
type: method
interface: IImportDxfDwgData
member: SetSheetScale
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io]
---

# IImportDxfDwgData.SetSheetScale

Sets the sheet scale for the drawing.

## Signature

```csharp
System.Boolean SetSheetScale(System.String Sheet, System.Double Numerator, System.Double Denominator)
```

## Parameters

- `Sheet` (System.String): Sheet (layout) name of the input file or an empty string for all sheets
- `Numerator` (System.Double): Numerator of the scale
- `Denominator` (System.Double): Denominator of the scale

## Return Value

True if the sheet scale is set, false if not

## Remarks

This method only supports importing to a drawing; it does not support importing to a part sketch.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Import DXF File into Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Import_DXF_File_to_Drawing_Example_VB.htm)
- [Insert and Position DXF/DWG File in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_VB.htm)
- [Insert and Position DXF/DWG File in Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_VBNET.htm)
- [Insert and Position DXF/DWG File in Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_CSharp.htm)

## See Also

- `IImportDxfDwgData.GetSheetScale`
