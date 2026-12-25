---
type: method
interface: IImportDxfDwgData
member: SetPosition
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [documents, file-io]
---

# IImportDxfDwgData.SetPosition

Sets the position of the entities created in the drawing.

## Signature

```csharp
System.Boolean SetPosition(System.String Sheet, System.Int32 Positioning, System.Double X, System.Double Y)
```

## Parameters

- `Sheet` (System.String): Sheet (layout) name of the input file or an empty string for all sheets
- `Positioning` (System.Int32): Position as defined in swDwgImportEntitiesPositioning_e
- `X` (System.Double): X coordinate of the origin of the imported drawing
- `Y` (System.Double): Y coordinate of the origin of the imported drawing

## Return Value

True if the position is set, false if not

## Remarks

This method only supports importing to a drawing; it does not support importing to a part sketch.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Insert and Position DXF/DWG File in Drawing (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_CSharp.htm)
- [Insert and Position DXF/DWG File in Drawing (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_VBNET.htm)
- [Insert and Position DXF/DWG File in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_VB.htm)

## See Also

- `IImportDxfDwgData.GetPosition`
