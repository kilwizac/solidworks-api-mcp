---
type: method
interface: IDimXpertCompoundClosedSlot3DFeature
member: GetNominalTopPlane
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCompoundClosedSlot3DFeature.GetNominalTopPlane

Gets the coordinates and vector for the top reference plane of this DimXpert compound closed slot.

## Signature

```csharp
System.Boolean GetNominalTopPlane(out System.Double X, out System.Double Y, out System.Double Z, out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `X` (System.Double): X-coordinate of the top reference plane
- `Y` (System.Double): Y-coordinate of the top reference plane
- `Z` (System.Double): Z-coordinate of the top reference plane
- `I` (System.Double): I component of the direction vector of the top reference plane
- `J` (System.Double): J component of the direction vector of the top reference plane
- `K` (System.Double): K component of the direction vector of the top reference plane

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
