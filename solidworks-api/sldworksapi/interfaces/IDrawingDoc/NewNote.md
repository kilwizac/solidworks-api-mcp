---
type: method
interface: IDrawingDoc
member: NewNote
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.NewNote

Creates a new note at the selected location.

## Signature

```csharp
void NewNote(System.String Text, System.Double Height)
```

## Parameters

- `Text` (System.String): Text string for the note
- `Height` (System.Double): Height of the note in meters

## See Also

- `IDrawingDoc.CreateText2`
- `IDrawingDoc.ICreateText2`
- `IDrawingDoc.InsertNewNote2`
- `IDrawingDoc.InsertRevisionSymbol`
- `IDrawingDoc.ICreateCompoundNote`
- `IDrawingDoc.CreateCompoundNote`
