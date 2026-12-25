---
type: method
interface: IDrawingDoc
member: ReorderSheets
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.ReorderSheets

Reorders the drawing sheets per their positions in the input array.

## Signature

```csharp
System.Boolean ReorderSheets(System.Object NewSheetList)
```

## Parameters

- `NewSheetList` (System.Object): Array of the names of the sheets to reorder

## Return Value

True if the sheets are reordered per their position in NewSheetList, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IDrawingDoc.IReorderSheets`
- `IDrawingDoc.ActivateSheet`
- `IDrawingDoc.EditSheet`
- `IDrawingDoc.GetCurrentSheet`
- `IDrawingDoc.GetEditSheet`
- `IDrawingDoc.GetSheetCount`
- `IDrawingDoc.GetSheetNames`
- `IDrawingDoc.IGetCurrentSheet`
- `IDrawingDoc.NewSheet3`
- `IDrawingDoc.SetupSheet4`
- `IDrawingDoc.SheetNext`
- `IDrawingDoc.SheetPrevious`
- `ISheet`
