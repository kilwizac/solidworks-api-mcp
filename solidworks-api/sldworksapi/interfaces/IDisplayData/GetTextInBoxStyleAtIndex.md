---
type: method
interface: IDisplayData
member: GetTextInBoxStyleAtIndex
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents]
---

# IDisplayData.GetTextInBoxStyleAtIndex

Gets the text-in-box style of the specified text and table cell in a table annotation.

## Signature

```csharp
System.Int32 GetTextInBoxStyleAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Zero-based index of the text and table cell to examine

## Return Value

Text-in-box style as defined by swTextInBoxStyle_e

## Remarks

Text-in-box refers to a fixed-size area slightly smaller than the table cell.

## Availability

SOLIDWORKS 2004 FCS, Revision Numb4er 12.0

## See Also

- `IDisplayData.GetTextAngleAtIndex`
- `IDisplayData.GetTextAtIndex`
- `IDisplayData.GetTextCount`
- `IDisplayData.GetTextFontAtIndex`
- `IDisplayData.GetTextHeightAtIndex`
- `IDisplayData.GetTextInBoxHeightAtIndex`
- `IDisplayData.GetTextInBoxWidthAtIndex`
- `IDisplayData.GetTextInvertAtIndex`
- `IDisplayData.GetTextLineSpacingAtIndex`
- `IDisplayData.GetTextPositionAtIndex`
- `IDisplayData.GetTextRefPositionAtIndex`
- `IDisplayData.IGetTextPositionAtIndex`
- `IDisplayData.GetTextPlaneAtIndex`
