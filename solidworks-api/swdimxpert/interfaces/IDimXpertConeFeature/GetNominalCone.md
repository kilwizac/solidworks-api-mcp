---
type: method
interface: IDimXpertConeFeature
member: GetNominalCone
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertConeFeature.GetNominalCone

Gets various attributes for this DimXpert cone.

## Signature

```csharp
System.Boolean GetNominalCone(out System.Double Angle, out System.Double X, out System.Double Y, out System.Double Z, out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `Angle` (System.Double): Angle in radians of the cone
- `X` (System.Double): X-coordinate of the cone
- `Y` (System.Double): Y-coordinate of the cone
- `Z` (System.Double): Z-coordinate of the cone
- `I` (System.Double): I component of the direction vector of the cone
- `J` (System.Double): J component of the direction vector of the cone
- `K` (System.Double): K component of the direction vector of the cone

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Cone Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Cone_Feature_Example_VB.htm)
- [Get DimXpert Cone Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Cone_Feature_Example_VBNET.htm)
