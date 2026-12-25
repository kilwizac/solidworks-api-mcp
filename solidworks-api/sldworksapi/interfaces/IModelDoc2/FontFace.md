---
type: method
interface: IModelDoc2
member: FontFace
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, geometry, ui]
---

# IModelDoc2.FontFace

Changes the font face in the selected notes, dimensions, and GTols.

## Signature

```csharp
void FontFace(System.String Face)
```

## Parameters

- `Face` (System.String): Points to a null-terminated string that specifies the name of the font face (for example, Times New Roman)

## Remarks

You can also use ITextFormat for full control of text formatting. Obtain ITextFormat using the appropriate GetTextFormat method (see index entry GetTextFormat for a list of available GetTextFormat methods).

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.FontBold`
- `IModelDoc2.FontItalic`
- `IModelDoc2.FontPoints`
- `IModelDoc2.FontUnderline`
- `IModelDoc2.FontUnits`
