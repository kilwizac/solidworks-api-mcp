---
type: method
interface: IDisplayData
member: GetTextLineSpacingAtIndex
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IDisplayData.GetTextLineSpacingAtIndex

Gets the line spacing for this text.

## Signature

```csharp
System.Double GetTextLineSpacingAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Zero-based index of the text

## Return Value

Line spacing

## Remarks

Because display data can have multiple pieces of text, you must specify the index value of the desired text.

## See Also

- `IDisplayData.GetTextAngleAtIndex`
- `IDisplayData.GetTextAtIndex`
- `IDisplayData.GetTextCount`
- `IDisplayData.GetTextFontAtIndex`
- `IDisplayData.GetTextHeightAtIndex`
- `IDisplayData.GetTextInBoxHeightAtIndex`
- `IDisplayData.GetTextInBoxStyleAtIndex`
- `IDisplayData.GetTextInBoxWidthAtIndex`
- `IDisplayData.GetTextInvertAtIndex`
- `IDisplayData.GetTextPositionAtIndex`
- `IDisplayData.GetTextRefPositionAtIndex`
- `IDisplayData.IGetTextPositionAtIndex`
- `IDisplayData.GetTextPlaneAtIndex`
