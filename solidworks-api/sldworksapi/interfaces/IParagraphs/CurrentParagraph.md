---
type: property
interface: IParagraphs
member: CurrentParagraph
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# IParagraphs.CurrentParagraph

Gets or sets the current paragraph.

## Signature

```csharp
System.Int32 CurrentParagraph {get; set;}
```

## Return Value

0-based index of current paragraph

## Remarks

Before calling any of the methods of IParagraphs, you must call this method to set the current paragraph.

Use IParagraphs::Count to determine the index with which to set this property.

## Availability

SOLIDWORKS 2016 SP0 and later

## Examples

- [IParagraphs](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IParagraphs.html)
