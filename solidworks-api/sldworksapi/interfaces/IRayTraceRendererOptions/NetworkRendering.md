---
type: property
interface: IRayTraceRendererOptions
member: NetworkRendering
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.NetworkRendering

Gets or sets whether to enable network rendering.

## Signature

```csharp
System.Boolean NetworkRendering {get; set;}
```

## Return Value

True to enable network rendering, false to not

## Remarks

Only SOLIDWORKS Subscription Services customers can share the effort of rendering across multiple computers.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IRayTraceRendererOptions.ClientWorkload`
- `IRayTraceRendererOptions.NetworkSharedDirectory`
- `IRayTraceRendererOptions.SendDataForNetworkJob`
- `IRayTraceRendererOptions.OffloadedRendering`
