---
type: method
interface: IDimXpertIntersectLineFeature
member: GetNominalLine
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertIntersectLineFeature.GetNominalLine

Gets the coordinates and vector for this DimXpert intersect line.

## Signature

```csharp
System.Boolean GetNominalLine(out System.Double X, out System.Double Y, out System.Double Z, out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `X` (System.Double): X-coordinate of the intersect line
- `Y` (System.Double): Y-coordinate of the intersect line
- `Z` (System.Double): Z-coordinate of the intersect line
- `I` (System.Double): I component of the direction vector of the intersect line
- `J` (System.Double): J component of the direction vector of the intersect line
- `K` (System.Double): K component of the direction vector of the intersect line

## Return Value

True if method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Intersect Features Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Intersect_Features_Example_VB.htm)
- [Get DimXpert Intersect Features Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Intersect_Features_Example_VBNET.htm)
