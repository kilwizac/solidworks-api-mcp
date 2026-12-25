---
type: method
interface: IDimXpertSphereFeature
member: GetNominalSphere
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertSphereFeature.GetNominalSphere

Gets the coordinates and vector for this DimXpert sphere.

## Signature

```csharp
System.Boolean GetNominalSphere(out System.Double R, out System.Double X, out System.Double Y, out System.Double Z)
```

## Parameters

- `R` (System.Double): Radius of the sphere
- `X` (System.Double): X-coordinate of the origin of the sphere
- `Y` (System.Double): Y-coordinate of the origin of the sphere
- `Z` (System.Double): Z-coordinate of the origin of the sphere

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Sphere Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Sphere_Feature_Example_VB.htm)
- [Get DimXpert Sphere Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Sphere_Feature_Example_VBNET.htm)
