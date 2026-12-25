---
type: method
interface: IView
member: GetWeldSymbolCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetWeldSymbolCount

Gets the number of weld symbols on this drawing view.

## Signature

```csharp
System.Int32 GetWeldSymbolCount()
```

## Return Value

Total number of weld symbols on this drawing view

## Remarks

Call this method before calling IView::IGetWeldSymbols to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## See Also

- `IView.GetWeldSymbols`
