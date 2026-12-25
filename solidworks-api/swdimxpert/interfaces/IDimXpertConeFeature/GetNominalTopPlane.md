---
type: method
interface: IDimXpertConeFeature
member: GetNominalTopPlane
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertConeFeature.GetNominalTopPlane

Gets the coordinates and vector for the top plane of this DimXpert cone.

## Signature

```csharp
System.Boolean GetNominalTopPlane(out System.Double X, out System.Double Y, out System.Double Z, out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `X` (System.Double): X-coordinate of the top plane
- `Y` (System.Double): Y-coordinate of the top plane
- `Z` (System.Double): Z-coordinate of the top plane
- `I` (System.Double): I component of the direction vector of the top plane
- `J` (System.Double): J component of the direction vector of the top plane
- `K` (System.Double): J component of the direction vector of the top plane

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Cone Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Cone_Feature_Example_VB.htm)
- [Get DimXpert Cone Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Cone_Feature_Example_VBNET.htm)
