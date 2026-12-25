---
type: method
interface: IDrawingDoc
member: StartDrawing
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.StartDrawing

Provides faster creation of entities within a drawing.

## Signature

```csharp
void StartDrawing()
```

## Remarks

This method automatically disables inferencing to provide faster geometry creation. Use this method and IDrawingDoc::EndDrawing to bound your entity creation statements.
