---
type: method
interface: IDimXpertCompoundWidthFeature
member: GetNominalLongitude
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCompoundWidthFeature.GetNominalLongitude

Gets components of the longitudinal vector for this width.

## Signature

```csharp
System.Boolean GetNominalLongitude(out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `I` (System.Double): I component of the longitudinal unit vector of the width
- `J` (System.Double): J component of the longitudinal unit vector of the width
- `K` (System.Double): K component of the longitudinal unit vector of the width

## Return Value

True if method call is successful; false otherwise

## Remarks

The i, j, and k components of the longitudinal vector indicate the direction of a feature's length with respect to its part axes. For example, if the length of a feature goes along the y-axis of the part, its longitudinal vector is (0, 1, 0).

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
