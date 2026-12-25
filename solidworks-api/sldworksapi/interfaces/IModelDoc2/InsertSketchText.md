---
type: method
interface: IModelDoc2
member: InsertSketchText
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, sketches, ui]
---

# IModelDoc2.InsertSketchText

Inserts sketch text.

## Signature

```csharp
System.Object InsertSketchText(System.Double Ptx, System.Double Pty, System.Double Ptz, System.String Text, System.Int32 Alignment, System.Int32 FlipDirection, System.Int32 HorizontalMirror, System.Int32 WidthFactor, System.Int32 SpaceBetweenChars)
```

## Parameters

- `Ptx` (System.Double): X coordinate of starting point of text block
- `Pty` (System.Double): Y coordinate of starting point of text block
- `Ptz` (System.Double): Z coordinate of starting point of text block
- `Text` (System.String): Text to insert (see Remarks)
- `Alignment` (System.Int32):

  - 0 = Left
  - 1 = Center
  - 2 = Right
  - 3 = Fully justified

  (see Remarks)
- `FlipDirection` (System.Int32): 1 to flip text vertically about the selected entity, 0 to not (see Remarks)
- `HorizontalMirror` (System.Int32): 1 to flip text horizontally, 0 to not
- `WidthFactor` (System.Int32): 6 <= Percentage by which to evenly widen each character in the text block < = 1667
- `SpaceBetweenChars` (System.Int32): 1 <= Percentage of space between each character in the text block <= 10000; valid only if Alignment != 3

## Return Value

Sketch text

## Remarks

Alignment and FlipDirection are valid only when a curve, edge, or sketch segment is selected. Text appears along the selected entity. If an entity is not selected, Text appears horizontally starting at the origin. Select the curve, edge, or sketch segment with Mark = 1.

See the SOLIDWORKS Design user-interface help > Sketching > Sketch Entities > Sketch Text > SketchText PropertyManager topic for more information about this functionality.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Insert Text At Angle (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Text_at_Angle_Example_VB.htm)
- [Align Text With Line (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Align_Text_with_Line_Eample_VB.htm)
- [Insert Sketch Text and Hole (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sketch_Text_and_Hole_Example_VB.htm)
- [Insert Sketch Text and Hole (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sketch_Text_and_Hole_Example_VBNET.htm)
- [Insert Sketch Text and Hole (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sketch_Text_and_Hole_Example_CSharp.htm)

## See Also

- `IModelDoc2.DissolveSketchText`
