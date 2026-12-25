---
type: method
interface: IModelDoc2
member: FontPoints
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.FontPoints

Changes the font height (specified in points) in the selected notes, dimensions, and GTols.

## Signature

```csharp
void FontPoints(System.Int16 Points)
```

## Parameters

- `Points` (System.Int16): Height, in points, of the font

## Remarks

You can also use ITextFormat for full control of text formatting. Obtain ITextFormat using the appropriate GetTextFormat method (see index entry GetTextFormat for a list of available GetTextFormat methods).

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Add Watermark to Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Watermark_to_Part_Example_CSharp.htm)
- [Add Watermark to Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Watermark_to_Part_Example_VBNET.htm)
- [Add Watermark to Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Watermark_to_Part_Example_VB.htm)

## See Also

- `IModelDoc2.FontBold`
- `IModelDoc2.FontFace`
- `IModelDoc2.FontItalic`
- `IModelDoc2.FontUnderline`
- `IModelDoc2.FontUnits`
