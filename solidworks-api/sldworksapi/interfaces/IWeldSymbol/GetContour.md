---
type: method
interface: IWeldSymbol
member: GetContour
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# IWeldSymbol.GetContour

Gets the contour settings for this weld symbol.

## Signature

```csharp
System.Int32 GetContour(System.Boolean Top)
```

## Parameters

- `Top` (System.Boolean): If true, then get the contour setting for the portion of the symbol above the horizontal line; if false, then get the contour setting for the portion of the symbol below the horizontal line

## Return Value

Contour setting as defined by swWeldSymbolContourTypes_e

## Remarks

To set the contour settings for a weld symbol, use IWeldSymbol::SetText.

## Availability

SOLIDWORKS 1999 and later

## Examples

- [IWeldSymbol](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldSymbol.html)
