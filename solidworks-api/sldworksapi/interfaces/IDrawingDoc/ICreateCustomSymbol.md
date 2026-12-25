---
type: method
interface: IDrawingDoc
member: ICreateCustomSymbol
returns: CustomSymbol
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.ICreateCustomSymbol

Obsolete. Superseded by ISkethcManager::MakeSketchBlockFromFile, ISketchManager::MakeSketchBlockSelected, and ISketchManager::MakeSketchBlockFromSketch.

## Signature

```csharp
CustomSymbol ICreateCustomSymbol(System.Int32 SegmentCount, ref SketchSegment Segments, System.Int32 PointCount, ref SketchPoint Points, System.Int32 NoteCount, ref Note Notes)
```

## Parameters

- `SegmentCount` (System.Int32)
- `Segments` (SketchSegment)
- `PointCount` (System.Int32)
- `Points` (SketchPoint)
- `NoteCount` (System.Int32)
- `Notes` (Note)
