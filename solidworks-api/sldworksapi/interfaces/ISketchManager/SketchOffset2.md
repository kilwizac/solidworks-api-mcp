---
type: method
interface: ISketchManager
member: SketchOffset2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [sketches]
---

# ISketchManager.SketchOffset2

Offsets the selected sketch entities.

## Signature

```csharp
System.Boolean SketchOffset2(System.Double Offset, System.Boolean BothDirections, System.Boolean Chain, System.Int32 CapEnds, System.Int32 MakeConstruction, System.Boolean AddDimensions)
```

## Parameters

- `Offset` (System.Double): Offset value; negative value offsets the sketch entities in the opposite direction
- `BothDirections` (System.Boolean): True to offset the sketch entities in both directions, false to offset the sketch entities in one direction
- `Chain` (System.Boolean): True to offset the chain of sketch entities, false to offset only the selected sketch entities (see Remarks)
- `CapEnds` (System.Int32): Cap the ends as defined by swSkOffsetCapEndType_e
- `MakeConstruction` (System.Int32): Convert original and offset sketch entities to construction sketch entities as defined by swSkOffsetMakeConstructionType_e
- `AddDimensions` (System.Boolean): True to include the offset distance in the sketch, false to not

## Return Value

True if the selected sketch entities are offset, false if not

## Remarks

Specifying true for Chain offsets the selected sketch entities and any other sketch entities that belong to the same contour or chain (contiguous geometric entities like edges).

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Offset Sketch (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Sketch_Offset_Example_CSharp.htm)
- [Offset Sketch (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Sketch_Offset_Example_VBNET.htm)
- [Offset Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Sketch_Offset_Example_VB.htm)

## See Also

- `IModelDoc2.SketchOffsetEntities2`
- `IModelDoc2.SketchOffsetEdges`
- `IModelDocExtension.SketchOffsetOnSurface`
