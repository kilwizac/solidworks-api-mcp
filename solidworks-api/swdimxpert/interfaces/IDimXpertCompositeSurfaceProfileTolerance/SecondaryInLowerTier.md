---
type: property
interface: IDimXpertCompositeSurfaceProfileTolerance
member: SecondaryInLowerTier
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
readonly: true
---

# IDimXpertCompositeSurfaceProfileTolerance.SecondaryInLowerTier

Gets whether the secondary datum is repeated in the lower tier for this DimXpert composite surface profile tolerance.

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

- [Get DimXpert Tolerance6 Example (VBA)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance6_Example_VB.htm)
- [Get DimXpert Tolerance6 Example (VB.NET)](https://help.solidworks.com/2026/english/api/swdimxpertapi/Get_DimXpert_Tolerance6_Example_VBNET.htm)
