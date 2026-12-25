---
type: method
interface: IWeldSymbol
member: GetTextPositionAtIndex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# IWeldSymbol.GetTextPositionAtIndex

Gets the text's offset relative to the note's text point.

## Signature

```csharp
System.Object GetTextPositionAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the text where the index begins at 0

## Return Value

Array of doubles (see Remarks)

## Remarks

The return value is the following array of doubles:

[ textPtX, textPtY, textPtZ ]

where these text position values are offset values from the origin of this weld symbol.

## See Also

- `IWeldSymbol.GetText`
- `IWeldSymbol.GetTextAngleAtIndex`
- `IWeldSymbol.GetTextAtIndex`
- `IWeldSymbol.GetTextCount`
- `IWeldSymbol.GetTextHeightAtIndex`
- `IWeldSymbol.GetTextInvertAtIndex`
- `IWeldSymbol.GetTextRefPositionAtIndex`
- `IWeldSymbol.IGetTextPositionAtIndex`
- `IWeldSymbol.SetText`
