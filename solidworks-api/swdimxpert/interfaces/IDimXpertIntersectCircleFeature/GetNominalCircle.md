---
type: method
interface: IDimXpertIntersectCircleFeature
member: GetNominalCircle
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertIntersectCircleFeature.GetNominalCircle

Gets the coordinates and vector for this DimXpert intersect circle.

## Signature

```csharp
System.Boolean GetNominalCircle(out System.Double R, out System.Double X, out System.Double Y, out System.Double Z, out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `R` (System.Double): Radius of the intersect circle
- `X` (System.Double): X-coordinate of the origin of the intersect circle
- `Y` (System.Double): Y-coordinate of the origin of the intersect circle
- `Z` (System.Double): Z-coordinate of the origin of the intersect circle
- `I` (System.Double): I component of the direction vector of the intersect circle
- `J` (System.Double): J component of the direction vector of the intersect circle
- `K` (System.Double): K component of the direction vector of the intersect circle

## Return Value

True if method call is successful; false otherwise

## Remarks

The i, j, and k vector components indicate the pierce direction of a feature. For example, if a feature is sketched on the front x-y plane, its pierce vector is (0, 0, 1).

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Intersect Features Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Intersect_Features_Example_VB.htm)
- [Get DimXpert Intersect Features Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Intersect_Features_Example_VBNET.htm)
