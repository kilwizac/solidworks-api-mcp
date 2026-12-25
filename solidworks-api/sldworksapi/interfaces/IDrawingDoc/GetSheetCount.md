---
type: method
interface: IDrawingDoc
member: GetSheetCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.GetSheetCount

Gets the number of drawing sheets in this drawing.

## Signature

```csharp
System.Int32 GetSheetCount()
```

## Return Value

Number of drawing sheets in the drawing

## Remarks

Call this method before call IDrawingDoc::IGetSheetNames to determine the size of that method's return array.

## Examples

- [Print Drawing Document to File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Print_Drawing_Document_to_File_Example_VB.htm)

## See Also

- `IDrawingDoc.ActivateSheet`
- `IDrawingDoc.EditSheet`
- `IDrawingDoc.GetCurrentSheet`
- `IDrawingDoc.IGetSheetNames`
- `IDrawingDoc.GetEditSheet`
- `IDrawingDoc.GetSheetNames`
- `IDrawingDoc.IGetCurrentSheet`
- `IDrawingDoc.IReorderSheets`
- `IDrawingDoc.NewSheet3`
- `IDrawingDoc.ReorderSheets`
- `IDrawingDoc.SetupSheet4`
- `IDrawingDoc.SheetNext`
- `IDrawingDoc.SheetPrevious`
- `ISheet`
