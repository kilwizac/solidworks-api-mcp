---
type: property
interface: ISimulation
member: Duration
returns: System.Double
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [documents]
readonly: true
---

# ISimulation.Duration

Obsolete. Not superseded.

## Signature

```csharp
System.Double Duration {get;}
```

## Return Value

Elapsed time in seconds

## Remarks

If the Physical Simulation has not yet been calculated, then the return value is 0.0.

The return value represents the length of time that the simulation is expected to last. This means that if a bouncing ball takes 15 seconds to come to a stop, then this property returns a value of 15.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
