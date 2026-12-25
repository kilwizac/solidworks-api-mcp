---
type: method
interface: ISketchSegment
member: JogLine
returns: void
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [sketches]
---

# ISketchSegment.JogLine

Creates rectangular jog on the specified line.

## Signature

```csharp
void JogLine(System.Double XOnLine, System.Double YOnLine, System.Double ZOnLine, System.Double XOnJog, System.Double YOnJog, System.Double ZOnJog)
```

## Parameters

- `XOnLine` (System.Double): x coordinate where to begin the jog on the selected line
- `YOnLine` (System.Double): y coordinate where to begin the jog on the selected line
- `ZOnLine` (System.Double): z coordinate where to begin the jog on the selected line
- `XOnJog` (System.Double): x coordinate of the width and depth of the jog
- `YOnJog` (System.Double): y coordinate of the width and depth of the jog
- `ZOnJog` (System.Double): z coordinate of the width and depth of the jog

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Insert Explode Line Sketch and Jog Line (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Explode_Line_Sketch_and_Jog_Line_Example_VBNET.htm)
- [Insert Explode Line Sketch and Jog Line (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Explode_Line_Sketch_and_Jog_Line_Example_VB.htm)
- [Insert Explode Line Sketch and Jog Line (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Explode_Line_Sketch_and_Jog_Line_Example_CSharp.htm)

## See Also

- `ISketchManager.InsertExplodeLineSketch`
- `ISketchManager.Insert3DSketch`
- `ISketch.InsertRouteLine`
- `ISketchManager.CreateLine`
