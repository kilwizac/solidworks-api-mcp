---
type: property
interface: IRayTraceRendererOptions
member: CausticQuality
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.CausticQuality

Gets or sets the number of photons sampled at each pixel, which controls the quality of the caustics.

## Signature

```csharp
System.Int32 CausticQuality {get; set;}
```

## Return Value

Number of photons sampled at each pixel

## Remarks

Increasing the number of photons sampled at each pixel creates a smoother caustic effect at the expense of detail. Decreasing the number of photons results in a sharper caustic effect with increasing graininess.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IRayTraceRendererOptions.CausticAmount`
- `IRayTraceRendererOptions.DirectCaustics`
