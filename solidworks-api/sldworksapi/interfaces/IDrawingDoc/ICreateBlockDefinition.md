---
type: method
interface: IDrawingDoc
member: ICreateBlockDefinition
returns: BlockDefinition
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.ICreateBlockDefinition

Obsolete. Superseded by ISketchManager::MakeSketchBlockFromFile, ISketchManager::MakeSketchBlockSelected, and ISketchManager::MakeSketchBlockFromSketch.

## Signature

```csharp
BlockDefinition ICreateBlockDefinition(System.String Name, System.String XRefFileName, System.Boolean Instance, System.Int32 SegmentCount, ref SketchSegment Segments, System.Int32 PointCount, ref SketchPoint Points, System.Int32 NoteCount, ref Note Notes, System.Int32 DimensionCount, ref DisplayDimension Dimensions, System.Int32 BlockCount, ref BlockInstance Blocks)
```

## Parameters

- `Name` (System.String)
- `XRefFileName` (System.String)
- `Instance` (System.Boolean)
- `SegmentCount` (System.Int32)
- `Segments` (SketchSegment)
- `PointCount` (System.Int32)
- `Points` (SketchPoint)
- `NoteCount` (System.Int32)
- `Notes` (Note)
- `DimensionCount` (System.Int32)
- `Dimensions` (DisplayDimension)
- `BlockCount` (System.Int32)
- `Blocks` (BlockInstance)
