---
type: property
interface: IDimXpertCompositePositionTolerance
member: ModifierLowerTier
returns: swDimXpertMaterialConditionModifier_e
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
readonly: true
---

# IDimXpertCompositePositionTolerance.ModifierLowerTier

Gets the material condition modifer for the tolerance in the lower tier for this DimXpert composite position tolerance.

## Signature

```csharp
swDimXpertMaterialConditionModifier_e ModifierLowerTier {get;}
```

## Return Value

Material condition modifier as defined in swDimXpertMaterialConditionModifier_e

## Remarks

The second row of the Geometric Tolerance Properties dialog comes into play for composite tolerances. This lower tier property is set in the second row of the dialog.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
