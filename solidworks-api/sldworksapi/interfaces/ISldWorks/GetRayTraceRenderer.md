---
type: method
interface: ISldWorks
member: GetRayTraceRenderer
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetRayTraceRenderer

Get a ray-trace rendering engine.

## Signature

```csharp
System.Object GetRayTraceRenderer(System.Int32 RendererType)
```

## Parameters

- `RendererType` (System.Int32): Type of ray-trace rendering engine as defined in swRayTraceRenderType_e

## Return Value

Ray trace renderer

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## Examples

- [Render Model (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_CSharp.htm)
- [Render Model (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VBNET.htm)
- [Render Model (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Render_Model_Example_VB.htm)

## See Also

- `ISldWorks.IGetRayTraceRenderer`
