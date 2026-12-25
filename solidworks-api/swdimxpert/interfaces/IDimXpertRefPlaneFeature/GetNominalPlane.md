---
type: method
interface: IDimXpertRefPlaneFeature
member: GetNominalPlane
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2026 SP2
categories: [features]
---

# IDimXpertRefPlaneFeature.GetNominalPlane

Gets the coordinates and vector for this DimXpert reference plane.

## Signature

```csharp
System.Boolean GetNominalPlane(out System.Double X, out System.Double Y, out System.Double Z, out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `X` (System.Double): X-coordinate of the planev
- `Y` (System.Double): Y-coordinate of the plane
- `Z` (System.Double): Z-coordinate of the plane
- `I` (System.Double): I component of the direction vector of the plane
- `J` (System.Double): J component of the direction vector of the plane
- `K` (System.Double): K component of the direction vector of the plane

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2026 SP02, Revision Number 34.2
