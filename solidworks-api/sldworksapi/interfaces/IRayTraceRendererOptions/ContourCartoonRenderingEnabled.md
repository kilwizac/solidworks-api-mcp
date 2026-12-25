---
type: property
interface: IRayTraceRendererOptions
member: ContourCartoonRenderingEnabled
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.ContourCartoonRenderingEnabled

Gets or sets whether to enable contour/cartoon rendering.

## Signature

```csharp
System.Boolean ContourCartoonRenderingEnabled {get; set;}
```

## Return Value

True to enable contour/cartoon rendering, false to not

## Remarks

After setting this property, call IRayTraceRendererOptions::RenderType to set rendering to either contour or cartoon.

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

- `IRayTraceRendererOptions.ContourLineColor`
- `IRayTraceRendererOptions.ContourLineThickness`
