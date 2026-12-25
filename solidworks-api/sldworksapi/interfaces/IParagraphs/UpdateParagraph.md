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

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

See the IParagraphs examples.
