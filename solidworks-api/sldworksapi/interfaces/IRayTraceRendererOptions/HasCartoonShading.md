---
type: property
interface: IRayTraceRendererOptions
member: HasCartoonShading
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.HasCartoonShading

Gets or sets whether to render with cartoon shading.

## Signature

```csharp
System.Boolean HasCartoonShading {get; set;}
```

## Return Value

True to render with cartoon shading, false to not

## Remarks

This property is only available when IRayTraceRendererOptions::ContourCartoonRenderingEnabled is true and IRayTraceRendererOptions::RenderType is swRayTraceRenderingType_e.swRayTraceCartoon.

| To set cartoon... | Set IRayTraceRendererOptions::HasCartoonEdges to... | Set IRayTraceRendererOptions::HasCartoonShading to... |
|---|---|---|
| Edges | True | False |
| Shading | False | True |
| Edges and shading | True | True |

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IRayTraceRendererOptions.ContourLineColor`
- `IRayTraceRendererOptions.ContourLineThickness`
