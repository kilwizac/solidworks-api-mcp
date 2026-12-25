---
type: method
interface: IRayTraceRendererOptions
member: UpdateGraphics
returns: void
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
---

# IRayTraceRendererOptions.UpdateGraphics

Updates the graphics area.

## Signature

```csharp
void UpdateGraphics()
```

## Remarks

To visually verify your changes after changing a model's ray-trace rendering engine's options and before rendering the model, call this method.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Update Graphics Area After Changing Render Options (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Update_Graphics_After_Changing_Render_Options_Example_CSharp.htm)
- [Update Graphics Area After Changing Render Options (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Update_Graphics_After_Changing_Render_Options_Example_VBNET.htm)
- [Update Graphics Area After Changing Render Options (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Update_Graphics_After_Changing_Render_Options_Example_VB.htm)

## See Also

- `IRayTraceRenderer.InvokeFinalRender`
- `IRayTraceRenderer.RenderToFile`
