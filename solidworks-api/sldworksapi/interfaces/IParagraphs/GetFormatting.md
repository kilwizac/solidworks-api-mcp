---
type: method
interface: IParagraphs
member: GetFormatting
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
---

# IParagraphs.GetFormatting

Gets the formatting of the current paragraph.

## Signature

```csharp
System.Boolean GetFormatting(out System.Double Paragraphspacing, out System.Double LineSpacing)
```

## Parameters

- `Paragraphspacing` (System.Double): Paragraph spacing
- `LineSpacing` (System.Double): Line spacing

## Return Value

True if successful, false if not

## Remarks

Before calling this method, set the current paragraph using IParagraphs::CurrentParagraph.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IParagraphs.SetFormatting`
