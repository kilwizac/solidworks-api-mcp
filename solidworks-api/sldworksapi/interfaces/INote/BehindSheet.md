---
type: property
interface: INote
member: BehindSheet
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2013 SP0
categories: [dimensions]
readonly: false
---

# INote.BehindSheet

Places this note, located on the sheet format in a drawing, behind the drawing sheet.

## Signature

```csharp
System.Boolean BehindSheet {get; set;}
```

## Return Value

True to place this note, located on the sheet format in a drawing, behind the drawing sheet; false to not

## Remarks

This property places a note on the sheet format behind a drawing sheet, which allows you to display the note as watermark in a drawing. Before calling this property, you must call IDrawingDoc::EditTemplate and IDrawingDoc::EditSheet.

Use these properties to modify watermarks in parts and assemblies:
- INote::WatermarkNote
- INote::WatermarkBehindGeometry
- INote::WatermarkTransparencyLevel

## Availability

SOLIDWORKS 2013 FCS, Revision Number 21.0

## Examples

- [Place Note Behind Drawing Sheet (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Place_Note_Behind_Drawing_Sheet_Example_CSharp.htm)
- [Place Note Behind Drawing Sheet (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Place_Note_Behind_Drawing_Sheet_Example_VBNET.htm)
- [Place Note Behind Drawing Sheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Place_Note_Behind_Drawing_Sheet_Example_VB.htm)
