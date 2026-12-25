---
type: method
interface: IDimXpertSymmetryTolerance
member: GetZoneDirection
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertSymmetryTolerance.GetZoneDirection

Gets the zone direction of this DimXpert symmetry tolerance.

## Signature

```csharp
System.Boolean GetZoneDirection(out System.Double I, out System.Double J, out System.Double K)
```

## Parameters

- `I` (System.Double): I component of the zone direction vector
- `J` (System.Double): J component of the zone direction vector
- `K` (System.Double): K component of the zone direction vector

## Return Value

True if the method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Tolerance2 Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance2_Example_VB.htm)
- [Get DimXpert Tolerance2 Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance2_Example_VBNET.htm)
