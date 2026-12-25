---
type: method
interface: IRayTraceRenderer
member: CloseRayTraceRender
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [ui]
---

# IRayTraceRenderer.CloseRayTraceRender

Closes both the preview and final render windows.

## Signature

```csharp
System.Boolean CloseRayTraceRender()
```

## Return Value

True if both the preview and final render windows are closed, false if not

## Remarks

When this method is called after calling IRayTraceRenderer::Invoke FinalRender or IRayTraceRenderer::RenderToFile, then both the preview and final render windows are closed.

To leave the preview render window open, call IRayTraceRenderer::CloseFinalRenderWindow instead of calling IRayTraceRender::CloseRayTraceRender.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Render Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_CSharp.htm)
- [Render Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VBNET.htm)
- [Render Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VB.htm)
