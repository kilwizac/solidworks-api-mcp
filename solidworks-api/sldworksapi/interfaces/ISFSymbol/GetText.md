---
type: method
interface: ISFSymbol
member: GetText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [dimensions]
---

# ISFSymbol.GetText

Gets the specified text string in this surface finish symbol.

## Signature

```csharp
System.String GetText(System.Int32 WhichOne)
```

## Parameters

- `WhichOne` (System.Int32): Text item to get as defined in swSurfaceFinishSymbolText_e

## Return Value

Text string

## Remarks

Call ISFSymbol::GetTextCount before calling this method to get the number of text items.

To set the text strings, use ISFSymbol::SetText.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `ISFSymbol.GetTextAngleAtIndex`
- `ISFSymbol.GetTextAtIndex`
- `ISFSymbol.GetTextCount`
- `ISFSymbol.GetTextFontAtIndex`
- `ISFSymbol.GetTextHeightAtIndex`
- `ISFSymbol.GetTextInvertAtIndex`
- `ISFSymbol.GetTextPositionAtIndex`
- `ISFSymbol.GetTextRefPositionAtIndex`
- `ISFSymbol.IGetTextPositionAtIndex`
