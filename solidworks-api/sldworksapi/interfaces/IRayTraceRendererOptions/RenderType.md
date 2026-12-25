---
type: property
interface: IRayTraceRendererOptions
member: RenderType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.RenderType

Gets or sets whether to render with contour or cartoon lines.

## Signature

```csharp
System.Int32 RenderType {get; set;}
```

## Return Value

Render type as defined by swRayTraceRenderingType_e

## Remarks

This property is only available when IRayTraceRendererOptions::ContourCartoonRenderingEnabled is true.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Render Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_CSharp.htm)
- [Render Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VBNET.htm)
- [Render Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VB.htm)
- [Update Graphics Area After Changing Render Options (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Update_Graphics_After_Changing_Render_Options_Example_CSharp.htm)
- [Update Graphics Area After Changing Render Options (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Update_Graphics_After_Changing_Render_Options_Example_VBNET.htm)
- [Update Graphics Area After Changing Render Options (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Update_Graphics_After_Changing_Render_Options_Example_VB.htm)

## See Also

- `IRayTraceRendererOptions.HasCartoonEdges`
- `IRayTraceRendererOptions.HasCartoonShading`
- `IRayTraceRendererOptions.ShadedContour`
