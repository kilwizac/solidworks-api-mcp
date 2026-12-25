---
type: method
interface: IDisplayData
member: GetTextPositionAtIndex
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IDisplayData.GetTextPositionAtIndex

Gets the text item offset relative to the note text point.

## Signature

```csharp
System.Object GetTextPositionAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Zero-based index of the desired piece of text

## Return Value

Array of doubles (Remarks)

## Remarks

The return value is the following array of doubles:

[ textPtX, textPtY, textPtZ ]

where these text position values are actually offset values from the origin of this display data.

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
- `IDisplayData.GetTextLineSpacingAtIndex`
- `IDisplayData.GetTextRefPositionAtIndex`
- `IDisplayData.IGetTextPositionAtIndex`
- `IDisplayData.GetTextPlaneAtIndex`
