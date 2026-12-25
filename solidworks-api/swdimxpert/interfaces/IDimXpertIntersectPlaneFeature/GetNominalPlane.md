---
type: method
interface: IDimXpertIntersectPlaneFeature
member: GetNominalPlane
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertIntersectPlaneFeature.GetNominalPlane

Gets the coordinates and vector for this DimXpert intersect plane.

## Signature

```csharp
System.Boolean GetNominalPlane(out System.Double X, out System.Double Y, out System.Double Z, out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `X` (System.Double): X-coordinate of the intersect plane
- `Y` (System.Double): Y-coordinate of the intersect plane
- `Z` (System.Double): Z-coordinate of the intersect plane
- `I` (System.Double): I component of the direction vector of the intersect plane
- `J` (System.Double): J component of the direction vector of the intersect plane
- `K` (System.Double): K component of the direction vector of the intersect plane

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
