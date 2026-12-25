---
type: method
interface: IModelDoc2
member: FontUnderline
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.FontUnderline

Enables or disables underlining the selected notes, dimensions, and GTols.

## Signature

```csharp
void FontUnderline(System.Boolean Underline)
```

## Parameters

- `Underline` (System.Boolean): True to enable underlining, false to disable it

## Remarks

You can also use ITextFormat for full control of text formatting. Obtain ITextFormat using the appropriate GetTextFormat method (see index entry GetTextFormat for a list of available GetTextFormat methods).

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.FontBold`
- `IModelDoc2.FontFace`
- `IModelDoc2.FontItalic`
- `IModelDoc2.FontPoints`
- `IModelDoc2.FontUnits`
