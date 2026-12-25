---
type: method
interface: IWeldSymbol
member: GetText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IWeldSymbol.GetText

Gets individual pieces of text from the weld symbol.

## Signature

```csharp
System.String GetText(System.Int32 WhichText)
```

## Parameters

- `WhichText` (System.Int32): Text to retrieve as defined in swWeldSymbolTextTypes_e

## Return Value

Text

## Remarks

To set the individual pieces of text for a weld symbol, use IWeldSymbol::SetText.

## Availability

SOLIDWORKS 99, datecode 1999207

## See Also

- `IWeldSymbol.GetTextAngleAtIndex`
- `IWeldSymbol.GetTextAtIndex`
- `IWeldSymbol.GetTextCount`
- `IWeldSymbol.GetTextHeightAtIndex`
- `IWeldSymbol.GetTextInvertAtIndex`
- `IWeldSymbol.GetTextPositionAtIndex`
- `IWeldSymbol.GetTextRefPositionAtIndex`
- `IWeldSymbol.IGetTextPositionAtIndex`
