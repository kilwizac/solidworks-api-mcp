---
type: method
interface: IDimXpertCompositeDistanceBetweenDimTol
member: GetPlusAndMinusToleranceIntraFeature
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [features]
---

# IDimXpertCompositeDistanceBetweenDimTol.GetPlusAndMinusToleranceIntraFeature

Gets the plus and minus tolerance values for the feature-locating portion of this DimXpert composite distance-between dimension tolerance.

## Signature

```csharp
System.Boolean GetPlusAndMinusToleranceIntraFeature(out System.Double Plus, out System.Double Minus)
```

## Parameters

- `Plus` (System.Double): Plus tolerance value
- `Minus` (System.Double): Minus tolerance value

## Return Value

True if the method call is successful; false otherwise

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Tolerance2 Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance2_Example_VB.htm)
- [Get DimXpert Tolerance2 Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance2_Example_VBNET.htm)
