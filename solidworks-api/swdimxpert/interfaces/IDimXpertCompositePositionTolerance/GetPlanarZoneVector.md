---
type: method
interface: IDimXpertCompositePositionTolerance
member: GetPlanarZoneVector
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertCompositePositionTolerance.GetPlanarZoneVector

Gets the planar zone vector that is used for computing this DimXpert composite position tolerance.

## Signature

```csharp
System.Boolean GetPlanarZoneVector(out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `I` (System.Double): I component of the planar zone vector
- `J` (System.Double): J component of the planar zone vector
- `K` (System.Double): K component of the planar zone vector

## Return Value

True if the method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Tolerance3 Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance3_Example_VB.htm)
- [Get DimXpert Tolerance3 Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance3_Example_VBNET.htm)
