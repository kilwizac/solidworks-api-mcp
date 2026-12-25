---
type: property
interface: IRayTraceRendererOptions
member: OffloadedRendering
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.OffloadedRendering

Gets or sets whether to offload rendering to other networked machines.

## Signature

```csharp
System.Boolean OffloadedRendering {get; set;}
```

## Return Value

True to offload rendering, false to not

## Remarks

NOTE: Only SOLIDWORKS Subscription Services customers can share the effort of rendering across multiple computers.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IRayTraceRendererOptions.ClientWorkload`
- `IRayTraceRendererOptions.NetworkRendering`
- `IRayTraceRendererOptions.NetworkSharedDirectory`
- `IRayTraceRendererOptions.SendDataForNetworkJob`
