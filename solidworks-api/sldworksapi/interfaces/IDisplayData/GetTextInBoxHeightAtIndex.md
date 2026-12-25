---
type: method
interface: IDisplayData
member: GetTextInBoxHeightAtIndex
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [documents]
---

# IDisplayData.GetTextInBoxHeightAtIndex

Gets the text-in-box height of the specified text and table cell in a table annotation.

## Signature

```csharp
System.Double GetTextInBoxHeightAtIndex(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Zero-based index of the text and table cell to examine

## Return Value

Height of the text-in-box in system units

## Remarks

Text-in-box refers to a fixed-size area slightly smaller than the table cell.

If IDisplayData::GetTextInBoxStyleAtIndex returns swTextInBoxStyleNone, then this method returns 0 as well.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## See Also

- `IDisplayData.GetTextAngleAtIndex`
- `IDisplayData.GetTextAtIndex`
- `IDisplayData.GetTextCount`
- `IDisplayData.GetTextFontAtIndex`
- `IDisplayData.GetTextHeightAtIndex`
- `IDisplayData.GetTextInBoxStyleAtIndex`
- `IDisplayData.GetTextInBoxWidthAtIndex`
- `IDisplayData.GetTextInvertAtIndex`
- `IDisplayData.GetTextLineSpacingAtIndex`
- `IDisplayData.GetTextPositionAtIndex`
- `IDisplayData.GetTextRefPositionAtIndex`
- `IDisplayData.IGetTextPositionAtIndex`
- `IDisplayData.GetTextPlaneAtIndex`
