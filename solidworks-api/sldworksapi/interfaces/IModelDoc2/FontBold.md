---
type: method
interface: IModelDoc2
member: FontBold
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.FontBold

Enables or disables bold font style in the selected notes, dimensions, and GTols.

## Signature

```csharp
void FontBold(System.Boolean Bold)
```

## Parameters

- `Bold` (System.Boolean): True to enable bold font style, false to disable it

## Remarks

You can also use ITextFormat for full control of text formatting. Obtain ITextFormat using the appropriate GetTextFormat method (see index entry GetTextFormat for a list of available GetTextFormat methods).

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.FontFace`
- `IModelDoc2.FontItalic`
- `IModelDoc2.FontPoints`
- `IModelDoc2.FontUnderline`
- `IModelDoc2.FontUnits`
