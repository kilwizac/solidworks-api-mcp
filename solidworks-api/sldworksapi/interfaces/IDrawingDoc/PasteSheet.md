---
type: method
interface: IDrawingDoc
member: PasteSheet
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.PasteSheet

Copies and pastes a drawing sheet to the specified location of the drawing document, optionally renaming whenever duplicate names occur.

## Signature

```csharp
System.Boolean PasteSheet(System.Int32 InsertOption, System.Int32 RenameOption)
```

## Parameters

- `InsertOption` (System.Int32): Option as defined in swInsertOptions_e
- `RenameOption` (System.Int32): Option as defined in swRenameOptions_e; 1 to rename duplicate section, detail or auxiliary view names; 2 to not rename

## Return Value

True if successful, false if not

## Remarks

Before calling this method, you must:
1. Select a sheet.
2. Call IModelDoc2::EditCopy.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Copy and Paste Drawing Sheet (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Paste_Drawing_Sheet_Example_CSharp.htm)
- [Copy and Paste Drawing Sheet (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Paste_Drawing_Sheet_Example_VBNET.htm)
- [Copy and Paste Drawing Sheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Copy_and_Paste_Drawing_Sheet_Example_VB.htm)

## See Also

- `ISheet`
- `IDrawingDoc.ActivateSheet`
- `IDrawingDoc.EditSheet`
- `IDrawingDoc.GetEditSheet`
- `IDrawingDoc.GetSheetCount`
- `IDrawingDoc.GetSheetNames`
- `IDrawingDoc.IGetCurrentSheet`
- `IDrawingDoc.IReorderSheets`
- `IDrawingDoc.NewSheet3`
- `IDrawingDoc.ReorderSheets`
- `IDrawingDoc.SetupSheet5`
- `IDrawingDoc.SheetNext`
- `IDrawingDoc.SheetPrevious`
- `IDrawingDoc.Sheet`
