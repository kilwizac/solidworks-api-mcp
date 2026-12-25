---
type: property
interface: IRayTraceRendererOptions
member: NetworkSharedDirectory
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.NetworkSharedDirectory

Gets or sets the name of the shared network directory for network renders.

## Signature

```csharp
System.String NetworkSharedDirectory {get; set;}
```

## Return Value

Name of the shared network directory for network renders

## Remarks

Using a shared network directory for network renders:
- avoids having to send scene asset data to each node on the network.
- can be faster when using many client machines.

NOTE: Only SOLIDWORKS Subscription Services customers can share the effort of rendering across multiple computers.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IRayTraceRendererOptions.OffloadedRendering`
