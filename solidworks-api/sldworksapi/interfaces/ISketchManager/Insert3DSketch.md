---
type: method
interface: ISketchManager
member: Insert3DSketch
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [sketches]
---

# ISketchManager.Insert3DSketch

Inserts a new 3D sketch in a model or closes the active sketch.

## Signature

```csharp
void Insert3DSketch(System.Boolean UpdateEditRebuild)
```

## Parameters

- `UpdateEditRebuild` (System.Boolean): True if you want to edit and rebuild, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Insert Explode Line Sketch and Jog Line (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Explode_Line_Sketch_and_Jog_Line_Example_VBNET.htm)
- [Insert Explode Line Sketch and Jog Line (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Explode_Line_Sketch_and_Jog_Line_Example_VB.htm)
- [Insert Explode Line Sketch and Jog Line (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Explode_Line_Sketch_and_Jog_Line_Example_CSharp.htm)

## See Also

- `ISketchManager.AddToDB`
- `ISketchManager.CreateSketchPlane`
- `ISketchManager.DisplayWhenAdded`
- `ISketchManager.InsertExplodeLineSketch`
- `ISketchSegment.JogLine`
