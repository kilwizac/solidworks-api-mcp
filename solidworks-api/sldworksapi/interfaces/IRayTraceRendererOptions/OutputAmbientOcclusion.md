---
type: property
interface: IRayTraceRendererOptions
member: OutputAmbientOcclusion
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.OutputAmbientOcclusion

Gets or sets whether to render with ambient occlusion.

## Signature

```csharp
System.Boolean OutputAmbientOcclusion {get; set;}
```

## Return Value

True to render with ambient occlusion, false to not

## Remarks

Ambient occlusion is a global lighting method that adds realism to models by controlling the attenuation of ambient light due to occluded areas. Objects appear as they would on an overcast day.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0
