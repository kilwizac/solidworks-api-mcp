---
type: property
interface: IRayTraceRendererOptions
member: CausticAmount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.CausticAmount

Gets or sets the maximum number of photons fired, which controls the amount of visible caustics.

## Signature

```csharp
System.Int32 CausticAmount {get; set;}
```

## Return Value

Maximum number of photons fired

## Remarks

Increasing the amount of photons fired creates sharper and clearer caustics but increases rendering time.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IRayTraceRendererOptions.CausticQuality`
- `IRayTraceRendererOptions.DirectCaustics`
