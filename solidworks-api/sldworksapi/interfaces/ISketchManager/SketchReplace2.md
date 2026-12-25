---
type: method
interface: ISketchManager
member: SketchReplace2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [sketches]
---

# ISketchManager.SketchReplace2

Replaces a sketch entity in a model with another sketch entity, preserving all references.

## Signature

```csharp
System.Boolean SketchReplace2(System.Boolean MakeConstruction, System.Boolean MakeContour)
```

## Parameters

- `MakeConstruction` (System.Boolean): True to convert the replaced sketch entity to construction geometry, false to delete it
- `MakeContour` (System.Boolean): True to make the replacement sketch entity a contour, false to not

## Return Value

True if the the sketch entity is successfully replaced, false if not

## Remarks

Before calling this method, call IModelDocExtension::SelectByID2 with Append set to true to select each of the following entities:
1. Sketch entity to be replaced.
2. Replacement sketch entity that does not reference downstream geometry or have references outside of the sketch.

After calling this method, call ISketchManager::InsertSketch to rebuild the model with the replacement sketch.

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

- [Replace Sketch Entity (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Sketch_Example_VB.htm)
- [Replace Sketch Entity (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Sketch_Example_VBNET.htm)
- [Replace Sketch Entity (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Sketch_Example_CSharp.htm)
