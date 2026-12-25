---
type: method
interface: IView
member: IGetWeldSymbols
returns: WeldSymbol
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.IGetWeldSymbols

Gets all of the weld symbols on this drawing view.

## Signature

```csharp
WeldSymbol IGetWeldSymbols(System.Int32 NumWeldSymbol)
```

## Parameters

- `NumWeldSymbol` (System.Int32): Total number of weld symbols on this drawing view

## Return Value

- in-process, unmanaged C++: Pointer to an array of weld symbols
- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Use this method to obtain the array of weld symbols all at once instead of calling IView::GetFirstWeldSymbol and then repeatedly calling IWeldSymbol::GetNext to obtain the weld symbols in the drawing view.

Before calling this method, call IView::GetWeldSymbolCount to get the value for numWeldSymbol.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## See Also

- `IView.GetWeldSymbols`
