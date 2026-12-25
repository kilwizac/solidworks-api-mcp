---
type: property
interface: INote
member: WatermarkTransparencyLevel
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# INote.WatermarkTransparencyLevel

Gets or sets the transparency level of a note specified to be a watermark.

## Signature

```csharp
System.Double WatermarkTransparencyLevel {get; set;}
```

## Return Value

0.0 <= Level of transparency <= 1.0 (see Remarks)

## Remarks

This property is only available when INote::WatermarkNote is true.

A transparency level of 0.0 indicates that the transparency level is not set for the watermark; a transparency level of 1.0 indicates that the watermark is fully transparent.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Add Watermark to Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Watermark_to_Part_Example_CSharp.htm)
- [Add Watermark to Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Watermark_to_Part_Example_VBNET.htm)
- [Add Watermark to Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Watermark_to_Part_Example_VB.htm)

## See Also

- `INote.WatermarkBehindGeometry`
