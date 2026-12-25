---
type: method
interface: IWeldSymbol
member: GetTextAngleAtIndex
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IWeldSymbol.GetTextAngleAtIndex

Gets the text angle for the specified piece of text in this weld symbol.

## Signature

```csharp
System.Double GetTextAngleAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the piece of text where the index begins at 0

## Return Value

Text angle for the specified piece of text in radians; the angle is measured CCW from the X axis

## See Also

- `IWeldSymbol.GetTextAtIndex`
- `IWeldSymbol.GetText`
- `IWeldSymbol.GetTextCount`
- `IWeldSymbol.GetTextHeightAtIndex`
- `IWeldSymbol.GetTextInvertAtIndex`
- `IWeldSymbol.GetTextPositionAtIndex`
- `IWeldSymbol.GetTextRefPositionAtIndex`
- `IWeldSymbol.IGetTextPositionAtIndex`
- `IWeldSymbol.SetText`
