---
type: property
interface: IRayTraceRendererOptions
member: HasCartoonEdges
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [geometry, ui]
readonly: false
---

# IRayTraceRendererOptions.HasCartoonEdges

Gets or sets whether to render with cartoon edges.

## Signature

```csharp
System.Boolean HasCartoonEdges {get; set;}
```

## Return Value

True to render with cartoon edges, false to not

## Remarks

This property is only available when IRayTraceRendererOptions::ContourCartoonRenderingEnabled is true and IRayTraceRendererOptions::RenderType is swRayTraceRenderingType_e.swRayTraceCartoon.

| To set cartoon... | Set IRayTraceRendererOptions::HasCartoonEdges to... | Set IRayTraceRendererOptions::HasCartoonShading to... |
|---|---|---|
| Edges | True | False |
| Shading | False | True |
| Edges and shading | True | True |

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Update Graphics Area After Changing Render Options (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Update_Graphics_After_Changing_Render_Options_Example_CSharp.htm)
- [Update Graphics Area After Changing Render Options (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Update_Graphics_After_Changing_Render_Options_Example_VBNET.htm)
- [Update Graphics Area After Changing Render Options (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Update_Graphics_After_Changing_Render_Options_Example_VB.htm)

## See Also

- `IRayTraceRendererOptions.ContourLineColor`
- `IRayTraceRendererOptions.ContourLineThickness`
