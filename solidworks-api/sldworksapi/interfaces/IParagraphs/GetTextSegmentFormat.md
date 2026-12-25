---
type: method
interface: IParagraphs
member: GetTextSegmentFormat
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
---

# IParagraphs.GetTextSegmentFormat

Gets the text format for the specified text segment in the current paragraph.

## Signature

```csharp
System.Object GetTextSegmentFormat(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): 0-based index of text segment whose text format to get

## Return Value

ITextFormat

## Remarks

Paragraphs contain one or more text segments. Each text segment has a different format.

Before calling this method, set the current paragraph using IParagraphs::CurrentParagraph.

To populate Index, call IParagraphs::GetTextSegmentCount.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

See the IParagraphs examples.

## See Also

- `IParagraphs.GetTextSegmentText`
- `IParagraphs.SetTextSegmentFormat`
