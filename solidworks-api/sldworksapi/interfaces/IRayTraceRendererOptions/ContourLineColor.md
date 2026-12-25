---
type: property
interface: IRayTraceRendererOptions
member: ContourLineColor
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.ContourLineColor

Gets or sets the color of the contour lines.

## Signature

```csharp
System.Int32 ContourLineColor {get; set;}
```

## Return Value

RGB value for color of contour lines

## Remarks

This property is only available when IRayTraceRendererOptions::ContourCartoonRenderingEnabled is true.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Render Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_CSharp.htm)
- [Render Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VBNET.htm)
- [Render Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VB.htm)

## See Also

- `IRayTraceRendererOptions.ContourLineThickness`
