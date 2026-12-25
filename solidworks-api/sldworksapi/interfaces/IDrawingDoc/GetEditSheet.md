---
type: method
interface: IDrawingDoc
member: GetEditSheet
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [core, drawings, ui]
---

# IDrawingDoc.GetEditSheet

Gets whether the current drawing is in edit sheet mode or edit template mode.

## Signature

```csharp
System.Boolean GetEditSheet()
```

## Return Value

True for edit sheet mode, false for edit template mode

## Remarks

Use:
- IDrawingDoc::EditSheet to set the drawing to be editing the sheet.
- IDrawingDoc::EditTemplate to set the drawing to be editing the template.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IDrawingDoc.EditSketch`
