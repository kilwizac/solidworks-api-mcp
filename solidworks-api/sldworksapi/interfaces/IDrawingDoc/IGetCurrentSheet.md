---
type: method
interface: IDrawingDoc
member: IGetCurrentSheet
returns: Sheet
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.IGetCurrentSheet

Gets the currently active drawing sheet.

## Signature

```csharp
Sheet IGetCurrentSheet()
```

## Return Value

Pointer to the ISheet object

## Remarks

The returned ISheet object includes methods that you can use to access the IBomTable object.

## Examples

- [Insert Spline in Drawing (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Spline_in_Drawing_Example_CPlusPlus_COM.htm)

## See Also

- `IDrawingDoc.GetCurrentSheet`
- `IDrawingDoc.ActivateSheet`
- `IDrawingDoc.EditSheet`
- `IDrawingDoc.GetEditSheet`
- `IDrawingDoc.GetSheetCount`
- `IDrawingDoc.GetSheetNames`
- `IDrawingDoc.IGetSheetNames`
- `IDrawingDoc.IReorderSheets`
- `IDrawingDoc.ReorderSheets`
- `IDrawingDoc.SetupSheet4`
- `IDrawingDoc.SheetNext`
- `IDrawingDoc.SheetPrevious`
