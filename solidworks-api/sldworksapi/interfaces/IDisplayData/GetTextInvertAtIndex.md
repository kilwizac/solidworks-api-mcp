---
type: method
interface: IDisplayData
member: GetTextInvertAtIndex
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IDisplayData.GetTextInvertAtIndex

Gets the specified text's invert flag.

## Signature

```csharp
System.Int32 GetTextInvertAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Zero-based index of the desired piece of text

## Return Value

Text item invert flag

## Remarks

The invert flag specifies whether the text is mirrored (reflected) about the X axis. Any reflection is applied after text rotation.

## See Also

- `IDisplayData.GetTextAngleAtIndex`
- `IDisplayData.GetTextAtIndex`
- `IDisplayData.GetTextCount`
- `IDisplayData.GetTextFontAtIndex`
- `IDisplayData.GetTextHeightAtIndex`
- `IDisplayData.GetTextInBoxHeightAtIndex`
- `IDisplayData.GetTextInBoxStyleAtIndex`
- `IDisplayData.GetTextInBoxWidthAtIndex`
- `IDisplayData.GetTextLineSpacingAtIndex`
- `IDisplayData.GetTextPositionAtIndex`
- `IDisplayData.GetTextRefPositionAtIndex`
- `IDisplayData.IGetTextPositionAtIndex`
- `IDisplayData.GetTextPlaneAtIndex`
