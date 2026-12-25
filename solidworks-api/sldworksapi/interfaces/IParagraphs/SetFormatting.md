---
type: method
interface: IParagraphs
member: SetFormatting
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
---

# IParagraphs.SetFormatting

Sets the formatting of the current paragraph.

## Signature

```csharp
System.Boolean SetFormatting(System.Double Paragraphspacing, System.Double LineSpacing)
```

## Parameters

- `Paragraphspacing` (System.Double): Paragraph spacing
- `LineSpacing` (System.Double): Line spacing

## Return Value

True if successful, false if not

## Remarks

Before calling this method, set the current paragraph using IParagraphs::CurrentParagraph.

After calling this method, call IParagraphs::UpdateParagraph to update the model.

## Availability

SOLIDWORKS 2016 SP0 and later

## Examples

- [IParagraphs](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IParagraphs.html)

## See Also

- `IParagraphs.GetFormatting`
