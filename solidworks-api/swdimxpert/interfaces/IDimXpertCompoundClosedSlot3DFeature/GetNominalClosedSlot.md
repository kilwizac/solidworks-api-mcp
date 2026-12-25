---
type: method
interface: IDimXpertCompoundClosedSlot3DFeature
member: GetNominalClosedSlot
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCompoundClosedSlot3DFeature.GetNominalClosedSlot

Gets various attributes for this DimXpert compound closed slot.

## Signature

```csharp
System.Boolean GetNominalClosedSlot(out System.Double Width, out System.Double Length, out System.Double X, out System.Double Y, out System.Double Z, out System.Double I, out System.Double J, out System.Double K, out System.Double LongitudeI, out System.Double LongitudeJ, out System.Double LongitudeK)
```

## Parameters

- `Width` (System.Double): Width of the closed slot
- `Length` (System.Double): Length of the closed slot
- `X` (System.Double): X-coordinate of the closed slot origin
- `Y` (System.Double): Y-coordinate of the closed slot origin
- `Z` (System.Double): Z-coordinate of the closed slot origin
- `I` (System.Double): I component of the direction vector of the closed slot
- `J` (System.Double): J component of the direction vector of the closed slot
- `K` (System.Double): K component of the direction vector of the closed slot
- `LongitudeI` (System.Double): I component of the longitudinal unit vector of the closed slot
- `LongitudeJ` (System.Double): J component of the longitudinal unit vector of the closed slot
- `LongitudeK` (System.Double): K component of the longitudinal unit vector of the closed slot

## Return Value

True if method call is successful; false otherwise

## Remarks

The i, j, and k components of the longitudinal vector indicate the direction of a feature's length with respect to its part axes. For example, if the length of a feature goes along the y-axis of the part, its longitudinal vector is (0, 1, 0).

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Feature Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VB.htm)
- [Get DimXpert Feature Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Feature_Example_VBNET.htm)
