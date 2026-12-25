---
type: property
interface: IRayTraceRendererOptions
member: ShadedContour
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.ShadedContour

Gets or sets whether to shade the contours lines.

## Signature

```csharp
System.Boolean ShadedContour {get; set;}
```

## Return Value

True to shade the contour lines, false to not

## Remarks

This property is only available when IRayTraceRendererOptions::ContourCartoonRenderingEnabled is true and IRayTraceRendererOptions::RenderType is swRayTraceRenderingType_e.swRayTraceContour.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Render Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_CSharp.htm)
- [Render Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VBNET.htm)
- [Render Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VB.htm)

## See Also

- `IRayTraceRendererOptions.ContourLineColor`
- `IRayTraceRendererOptions.ContourLineThickness`
