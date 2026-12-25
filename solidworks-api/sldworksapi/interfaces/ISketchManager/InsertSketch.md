---
type: method
interface: ISketchManager
member: InsertSketch
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchManager.InsertSketch

Inserts a new sketch in the current part or assembly document.

## Signature

```csharp
void InsertSketch(System.Boolean UpdateEditRebuild)
```

## Parameters

- `UpdateEditRebuild` (System.Boolean): True to rebuild the part with any changes made to the sketch and exit sketch mode, false to not

## Remarks

This method does not support drawing documents.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Insert Sheet Metal Edge Flange (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Sheet_Metal_Edge_Flange_Example_VB.htm)
- [Create Equation-driven Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_CSharp.htm)
- [Create Equation-driven Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_VBNET.htm)
- [Create Equation-driven Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Equation-driven_Curve_Example_VB.htm)
- [Insert and Resize Sketch Slot (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Resize_Sketch_Slot_Example_CSharp.htm)
- [Insert and Resize Sketch Slot (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Resize_Sketch_Slot_Example_VBNET.htm)
- [Insert and Resize Sketch Slot (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Resize_Sketch_Slot_Example_VB.htm)
