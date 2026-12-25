---
type: method
interface: IDimXpertIntersectPointFeature
member: GetNominalPoint
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertIntersectPointFeature.GetNominalPoint

Gets the coordinates of this DimXpert intersect point.

## Signature

```csharp
System.Boolean GetNominalPoint(out System.Double X, out System.Double Y, out System.Double Z)
```

## Parameters

- `X` (System.Double): X-coordinate of the intersect point
- `Y` (System.Double): Y-coordinate of the intersect point
- `Z` (System.Double): Z-coordinate of the intersect point

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Intersect Features Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Intersect_Features_Example_VB.htm)
- [Get DimXpert Intersect Features Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Intersect_Features_Example_VBNET.htm)
