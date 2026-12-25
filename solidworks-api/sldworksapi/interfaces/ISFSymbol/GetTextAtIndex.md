---
type: method
interface: ISFSymbol
member: GetTextAtIndex
returns: System.String
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# ISFSymbol.GetTextAtIndex

Gets the specified text string from this surface finish symbol.

## Signature

```csharp
System.String GetTextAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the text where the index begins at 0

## Return Value

Text string for the text

## Remarks

Call ISFSymbol::GetTextCount before calling this method to get the number of text items.

## See Also

- `ISFSymbol.GetText`
- `ISFSymbol.GetTextAngleAtIndex`
- `ISFSymbol.GetTextFontAtIndex`
- `ISFSymbol.GetTextHeightAtIndex`
- `ISFSymbol.GetTextInvertAtIndex`
- `ISFSymbol.GetTextPositionAtIndex`
- `ISFSymbol.GetTextRefPositionAtIndex`
- `ISFSymbol.IGetTextPositionAtIndex`
- `ISFSymbol.SetText`
