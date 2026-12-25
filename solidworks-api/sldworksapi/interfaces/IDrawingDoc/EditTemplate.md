---
type: method
interface: IDrawingDoc
member: EditTemplate
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.EditTemplate

Puts the template of the current drawing sheet in edit mode.

## Signature

```csharp
void EditTemplate()
```

## Remarks

Creating subsequent geometry resides on the drawing template.

You can use this method with IDrawingDoc::EditSheet or IDrawingDoc::EditSketch. Use IDrawingDoc::GetEditSheet to determine the current state.

## Examples

- [Place Note Behind Drawing Sheet (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Place_Note_Behind_Drawing_Sheet_Example_CSharp.htm)
- [Place Note Behind Drawing Sheet (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Place_Note_Behind_Drawing_Sheet_Example_VBNET.htm)
- [Place Note Behind Drawing Sheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Place_Note_Behind_Drawing_Sheet_Example_VB.htm)

## See Also

- `ISheet.ReloadTemplate`
- `ISheet.SaveFormat`
