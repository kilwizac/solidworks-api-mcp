---
type: method
interface: IParagraphs
member: SetTextSegmentFormat
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
---

# IParagraphs.SetTextSegmentFormat

Sets the text format for the specified text segment in the current paragraph.

## Signature

```csharp
System.Boolean SetTextSegmentFormat(System.Int32 Segment, System.Object Format)
```

## Parameters

- `Segment` (System.Int32): 0-based index of the text segment whose format to set
- `Format` (System.Object): ITextFormat

## Return Value

True if successful, false if not

## Remarks

Paragraphs contain one or more text segments. Each text segment has a different format.

Before calling this method:
- set the current paragraph using IParagraphs::CurrentParagraph.
- call IParagraphs::GetTextSegmentCount to get the total number of text segments and a valid value for Segment.

After calling this method, call IParagraphs::UpdateParagraph to update the model.

## Availability

SOLIDWORKS 2016 SP0 and later

## Examples

- [IParagraphs](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IParagraphs.html)

## See Also

- `IParagraphs.GetTextSegmentFormat`
