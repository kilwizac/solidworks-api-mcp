---
type: method
interface: IDimXpertCompositeLineProfileTolerance
member: GetPlanarZoneVector
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertCompositeLineProfileTolerance.GetPlanarZoneVector

Gets the planar zone vector that is used for computing this DimXpert composite line profile tolerance.

## Signature

```csharp
System.Boolean GetPlanarZoneVector(out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `I` (System.Double): I component of the planar zone vector
- `J` (System.Double): J component of the planar zone vector
- `K` (System.Double): K component of the planar zone vector

## Return Value

True if the method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
