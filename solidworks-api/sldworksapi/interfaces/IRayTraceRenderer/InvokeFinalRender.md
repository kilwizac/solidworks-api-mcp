---
type: method
interface: IRayTraceRenderer
member: InvokeFinalRender
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IRayTraceRenderer.InvokeFinalRender

Invokes the final render window.

## Signature

```csharp
System.Boolean InvokeFinalRender()
```

## Return Value

True if final render window is invoked, false if not

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Render Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_CSharp.htm)
- [Render Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VBNET.htm)
- [Render Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VB.htm)

## See Also

- `IRayTraceRendererOptions.UpdateGraphics`
- `IRayTraceRendererOptions.FinalRenderQuality`
- `IRayTraceRenderer.AbortFinalRender`
- `IRayTraceRenderer.CloseRayTraceRender`
- `IRayTraceRenderer.RenderToFile`
