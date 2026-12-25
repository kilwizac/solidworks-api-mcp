---
type: property
interface: IRayTraceRendererOptions
member: ClientWorkload
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [ui]
readonly: false
---

# IRayTraceRendererOptions.ClientWorkload

Gets or sets how many buckets (sections of rendering) are sent to each client processor.

## Signature

```csharp
System.Int32 ClientWorkload {get; set;}
```

## Return Value

Number of buckets sent to each client processor (see Remarks)

## Remarks

A high client workload setting is appropriate if the client machines are more powerful than the coordinator machine.

Using a shared network directory for network renders:
- can be faster when using many client machines.
- avoids having to send scene asset data to each node on the network.

NOTE: Only SOLIDWORKS Subscription Services customers can share the effort of rendering across multiple computers.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IRayTraceRendererOptions.OffloadedRendering`
