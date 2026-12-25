---
type: method
interface: ISFSymbol
member: GetTextAngleAtIndex
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# ISFSymbol.GetTextAngleAtIndex

Gets the text angle for the specified text in this surface finish symbol.

## Signature

```csharp
System.Double GetTextAngleAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the text where the index begins at 0

## Return Value

Text angle for the text in radians; the angle is measured CCW from the X axis

## Remarks

Call ISFSymbol::GetTextCount before calling this method to get the number of text items.

## See Also

- `ISFSymbol.GetTextAtIndex`
- `ISFSymbol.GetTextFontAtIndex`
- `ISFSymbol.GetTextHeightAtIndex`
- `ISFSymbol.GetTextInvertAtIndex`
- `ISFSymbol.GetTextPositionAtIndex`
- `ISFSymbol.GetTextRefPositionAtIndex`
- `ISFSymbol.IGetTextPositionAtIndex`
- `ISFSymbol.SetText`
- `ISFSymbol.GetText`
