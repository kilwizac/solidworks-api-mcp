---
type: method
interface: IDrawingDoc
member: IReorderSheets
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.IReorderSheets

Reorders the drawing sheets per their positions in the input array.

## Signature

```csharp
System.Boolean IReorderSheets(System.Int32 SheetCount, ref System.String NewSheetList)
```

## Parameters

- `SheetCount` (System.Int32): Number of sheets to reorder
- `NewSheetList` (System.String): Array of the names of the sheets to reorder

## Return Value

True if the sheets are reordered per their position in NewSheetList, false if not

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IDrawingDoc.ReorderSheets`
- `IDrawingDoc.ActivateSheet`
- `IDrawingDoc.EditSheet`
- `IDrawingDoc.GetCurrentSheet`
- `IDrawingDoc.GetEditSheet`
- `IDrawingDoc.GetSheetCount`
- `IDrawingDoc.GetSheetNames`
- `IDrawingDoc.IGetCurrentSheet`
- `IDrawingDoc.IGetSheetNames`
- `IDrawingDoc.SetupSheet4`
- `ISheet.GetName`
- `ISheet.SetName`
