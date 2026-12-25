---
type: method
interface: IDimXpertConeFeature
member: GetNominalBottomPlane
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertConeFeature.GetNominalBottomPlane

Gets the coordinates and vector for the bottom plane of this DimXpert cone.

## Signature

```csharp
System.Boolean GetNominalBottomPlane(out System.Double X, out System.Double Y, out System.Double Z, out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `X` (System.Double): X-coordinate of the bottom plane
- `Y` (System.Double): Y-coordinate of the bottom plane
- `Z` (System.Double): Z-coordinate of the bottom plane
- `I` (System.Double): I component of the direction vector of the bottom plane
- `J` (System.Double): J component of the direction vector of the bottom plane
- `K` (System.Double): K component of the direction vector of the bottom plane

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Cone Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Cone_Feature_Example_VB.htm)
- [Get DimXpert Cone Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Cone_Feature_Example_VBNET.htm)
