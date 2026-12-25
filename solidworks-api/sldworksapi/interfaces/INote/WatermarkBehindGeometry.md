---
type: property
interface: INote
member: WatermarkBehindGeometry
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# INote.WatermarkBehindGeometry

Gets or sets whether to place this note, specified to be a watermark, behind the geometry in a part or assembly.

## Signature

```csharp
System.Boolean WatermarkBehindGeometry {get; set;}
```

## Return Value

True to place this note behind the geometry in a part or assembly, false to place this note in front of the geometry in a part or assembly

## Remarks

This property is only available when INote::WatermarkNote is true.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Add Watermark to Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Watermark_to_Part_Example_CSharp.htm)
- [Add Watermark to Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Watermark_to_Part_Example_VBNET.htm)
- [Add Watermark to Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Watermark_to_Part_Example_VB.htm)

## See Also

- `INote.WatermarkTransparencyLevel`
