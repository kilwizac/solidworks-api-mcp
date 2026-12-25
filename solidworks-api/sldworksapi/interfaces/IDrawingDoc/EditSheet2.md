---
type: method
interface: IDrawingDoc
member: EditSheet2
returns: void
docset: sldworksapi
deprecated: false
since_version: 2024 SP2
categories: [core, drawings, ui]
---

# IDrawingDoc.EditSheet2

Puts the current drawing sheet in edit mode.

## Signature

```csharp
void EditSheet2()
```

## Remarks

The drawing sheet in edit mode ensures graphics updates and contains all subsequently created geometry.

You can use this method with IDrawingDoc::EditSketch or IDrawingDoc::EditTemplate. Use IDrawingDoc::GetEditSheet to determine the current state.

## Availability

SOLIDWORKS 2024 SP02, Revision Number 32.2

## Examples

- [Place Note Behind Drawing Sheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Place_Note_Behind_Drawing_Sheet_Example_VB.htm)
- [Place Note Behind Drawing Sheet (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Place_Note_Behind_Drawing_Sheet_Example_VBNET.htm)
- [Place Note Behind Drawing Sheet (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Place_Note_Behind_Drawing_Sheet_Example_CSharp.htm)

## See Also

- `ISheet`
