---
type: method
interface: IModelDoc2
member: FontItalic
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.FontItalic

Enables or disables italic font style in the selected notes, dimensions, and GTols.

## Signature

```csharp
void FontItalic(System.Boolean Italic)
```

## Parameters

- `Italic` (System.Boolean): True to enable italic font style, false to disable

## Remarks

You can also use ITextFormat for full control of text formatting. Obtain ITextFormat using the appropriate GetTextFormat method (see index entry GetTextFormat for a list of available GetTextFormat methods).

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.FontBold`
- `IModelDoc2.FontFace`
- `IModelDoc2.FontPoints`
- `IModelDoc2.FontUnderline`
- `IModelDoc2.FontUnits`
