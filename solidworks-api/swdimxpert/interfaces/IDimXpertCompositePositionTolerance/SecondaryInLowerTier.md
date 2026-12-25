---
type: property
interface: IDimXpertCompositePositionTolerance
member: SecondaryInLowerTier
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
readonly: true
---

# IDimXpertCompositePositionTolerance.SecondaryInLowerTier

Gets whether the secondary datum is repeated in the lower tier of this DimXpert composite position tolerance.

## Signature

```csharp
System.Boolean SecondaryInLowerTier {get;}
```

## Return Value

True if the secondary datum is repeated in the lower tier; false otherwise

## Remarks

The second row of the Geometric Tolerance Properties dialog comes into play for composite tolerances. This lower tier property is set in the second row of the dialog.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Get DimXpert Tolerance3 Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance3_Example_VB.htm)
- [Get DimXpert Tolerance3 Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance3_Example_VBNET.htm)
