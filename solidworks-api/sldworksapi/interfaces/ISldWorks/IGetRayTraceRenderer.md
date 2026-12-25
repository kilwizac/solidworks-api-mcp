---
type: method
interface: ISldWorks
member: IGetRayTraceRenderer
returns: RayTraceRenderer
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, documents, ui]
---

# ISldWorks.IGetRayTraceRenderer

Get a ray-trace rendering engine.

## Signature

```csharp
RayTraceRenderer IGetRayTraceRenderer(System.Int32 RendererType)
```

## Parameters

- `RendererType` (System.Int32): Type of ray-trace rendering engine as defined in swRayTraceRenderType_e

## Return Value

Ray trace renderer

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `ISldWorks.GetRayTraceRenderer`
