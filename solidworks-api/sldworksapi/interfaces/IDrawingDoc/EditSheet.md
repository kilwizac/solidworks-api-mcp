---
type: method
interface: IDrawingDoc
member: EditSheet
returns: void
docset: sldworksapi
deprecated: true
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.EditSheet

Obsolete. Superseded by IDrawingDoc::EditSheet2.

## Signature

```csharp
void EditSheet()
```

## Remarks

Subsequently created geometry resides on this drawing sheet.

You can use this method with IDrawingDoc::EditSketch or IDrawingDoc::EditTemplate. Use IDrawingDoc::GetEditSheet to determine the current state.

## See Also

- `ISheet`
