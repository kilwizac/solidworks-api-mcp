---
type: method
interface: IParagraphs
member: GetText
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
---

# IParagraphs.GetText

Gets the text of the current paragraph.

## Signature

```csharp
System.String GetText(System.Boolean ShowWordWrap)
```

## Parameters

- `ShowWordWrap` (System.Boolean): True to show word wrap, false to not

## Return Value

Text of the current paragraph

## Remarks

Before calling this method, set the current paragraph using IParagraphs::CurrentParagraph.

## Availability

SOLIDWORKS 2016 SP0 and later

## Examples

- [IParagraphs](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IParagraphs.html)
