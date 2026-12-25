---
type: method
interface: IDimXpertStraightnessTolerance
member: GetPerUnitLength
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertStraightnessTolerance.GetPerUnitLength

Gets the per unit length for this DimXpert straightness tolerance.

## Signature

```csharp
System.Boolean GetPerUnitLength(out System.Boolean Enabled, out System.Double Distance)
```

## Parameters

- `Enabled` (System.Boolean): True if per unit length is in effect; false otherwise
- `Distance` (System.Double): Length distance per unit length

## Return Value

True if the method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Tolerance4 Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance4_Example_VB.htm)
- [Get DimXpert Tolerance4 Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance4_Example_VBNET.htm)
