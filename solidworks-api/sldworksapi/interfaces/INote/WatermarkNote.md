---
type: property
interface: INote
member: WatermarkNote
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# INote.WatermarkNote

Gets or sets whether the note is a watermark in a part or assembly.

## Signature

```csharp
System.Boolean WatermarkNote {get; set;}
```

## Return Value

True if the note is a watermark in a part or assembly, false if not

## Remarks

To add a watermark to a part or assembly document:
1. Open a part or assembly document.
2. Expand the Annotations folder in the FeatureManager design tree.
3. Right click Notes Area and click Activate.
4. Click Insert > Annotations > Note
5. Place the note in the graphics area, type the note text, and click OK in the Notes PropertyManager page.
6. Right-click the note and click Watermark.

Use ISheet::BehindSheet to place a note on the sheet format behind a drawing sheet, which allows you to display the note as watermark in a drawing.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Add Watermark to Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Watermark_to_Part_Example_CSharp.htm)
- [Add Watermark to Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Watermark_to_Part_Example_VBNET.htm)
- [Add Watermark to Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Watermark_to_Part_Example_VB.htm)

## See Also

- `INote.WatermarkBehindGeometry`
- `INote.WatermarkTransparencyLevel`
