---
type: method
interface: IView
member: GetDowelSymbolCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP1
categories: [drawings, ui]
---

# IView.GetDowelSymbolCount

Gets the number of dowel symbols in this drawing view.

## Signature

```csharp
System.Int32 GetDowelSymbolCount()
```

## Return Value

Number of dowel symbols

## Remarks

Call this method before calling IView::IGetDowelSymbols to determine the size of the array for that method.

## Availability

SOLIDWORKS 2009 SP1, Revision Number 17.1

## See Also

- `IView.GetDowelSymbols`
