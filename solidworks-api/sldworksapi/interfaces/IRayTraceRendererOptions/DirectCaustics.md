---
type: property
interface: IRayTraceRendererOptions
member: DirectCaustics
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.DirectCaustics

Gets or sets whether to enable direct caustics in the final render.

## Signature

```csharp
System.Boolean DirectCaustics {get; set;}
```

## Return Value

True to enable direct caustics in the final render, false to not

## Remarks

Direct caustics are only visible in the final render and only when reflected off a floor appearance or physical geometry using a spot or point light. The light bounces off or filters through the model creating a bright pattern on the floor.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IRayTraceRendererOptions.CausticAmount`
- `IRayTraceRendererOptions.CausticQuality`
- `IRayTraceRendererOptions.FinalRenderQuality`
- `IRayTraceRendererOptions.PreviewRenderQuality`
