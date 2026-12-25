---
type: method
interface: IParagraphs
member: UpdateParagraph
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
---

# IParagraphs.UpdateParagraph

Updates the model with the changes made to the current paragraph.

## Signature

```csharp
System.Boolean UpdateParagraph()
```

## Return Value

True if the model is updated with the paragraph changes, false if not

## Remarks

You must call this method to update the model after calling:
- IParagraphs::SetBulletsAndNumbering
- IParagraphs::SetFormatting
- IParagraphs::SetIndentation
- IParagraphs::SetTextSegmentFormat

## Availability

SOLIDWORKS 2016 SP0 and later

## Examples

- [IParagraphs](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IParagraphs.html)
