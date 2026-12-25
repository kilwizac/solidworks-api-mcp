---
type: property
interface: IDimXpertCompositeLineProfileTolerance
member: PrimaryInLowerTier
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
readonly: true
---

# IDimXpertCompositeLineProfileTolerance.PrimaryInLowerTier

Gets whether the primary datum is repeated in the lower tier of this DimXpert composite line profile tolerance.

## Signature

```csharp
System.Boolean PrimaryInLowerTier {get;}
```

## Return Value

True if the primary datum is repeated in the lower tier; false otherwise

## Remarks

The second row of the Geometric Tolerance Properties dialog comes into play for composite tolerances. This lower tier property is set in the second row of the dialog.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
