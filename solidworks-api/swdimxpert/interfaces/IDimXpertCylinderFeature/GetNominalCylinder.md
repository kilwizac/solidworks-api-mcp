---
type: method
interface: IDimXpertCylinderFeature
member: GetNominalCylinder
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCylinderFeature.GetNominalCylinder

Gets various attributes for this DimXpert cylinder.

## Signature

```csharp
System.Boolean GetNominalCylinder(out System.Double R, out System.Double X, out System.Double Y, out System.Double Z, out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `R` (System.Double): Radius of the cylinder
- `X` (System.Double): X-coordinate of the cylinder
- `Y` (System.Double): Y-coordinate of the cylinder
- `Z` (System.Double): Z-coordinate of the cylinder
- `I` (System.Double): I component of the direction vector of the cylinder
- `J` (System.Double): J component of the direction vector of the cylinder
- `K` (System.Double): K component of the direction vector of the cylinder

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
