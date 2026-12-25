---
type: method
interface: IDimXpertPositionTolerance
member: GetMaxTolerance
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertPositionTolerance.GetMaxTolerance

Gets the maximum tolerance for this DimXpert position tolerance.

## Signature

```csharp
System.Boolean GetMaxTolerance(out System.Boolean IsMax, out System.Double Tolerance)
```

## Parameters

- `IsMax` (System.Boolean): True if maximum tolerance is set; false otherwise
- `Tolerance` (System.Double): Maximum tolerance value

## Return Value

True if the method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Tolerance3 Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance3_Example_VB.htm)
- [Get DimXpert Tolerance3 Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance3_Example_VBNET.htm)
