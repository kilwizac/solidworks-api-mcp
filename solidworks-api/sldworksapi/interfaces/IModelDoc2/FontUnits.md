---
type: method
interface: IModelDoc2
member: FontUnits
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.FontUnits

Changes font height (specified in current system units) in the selected notes, dimensions, and GTols.

## Signature

```csharp
void FontUnits(System.Double Units)
```

## Parameters

- `Units` (System.Double): Specifies the font height in current system units (for example, inches, millimeters, and so on)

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
- `IModelDoc2.FontPoints`
- `IModelDoc2.FontUnderline`
