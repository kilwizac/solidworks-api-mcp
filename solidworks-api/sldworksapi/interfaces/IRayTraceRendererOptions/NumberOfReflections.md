---
type: property
interface: IRayTraceRendererOptions
member: NumberOfReflections
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.NumberOfReflections

Gets or sets the number of reflections in the final render.

## Signature

```csharp
System.Int32 NumberOfReflections {get; set;}
```

## Return Value

0 <= Number of reflections <= 32

## Remarks

This property is only available when IRayTraceRendererOptions::CustomRenderSettings is true.

The number of reflections impacts rendering performance, so only use a high number of reflections to correctly see objects in the rendering.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IRayTraceRendererOptions.NumberOfRefractions`
