---
type: method
interface: IDimXpertCompositePositionTolerance
member: GetMaxToleranceLowerTier
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertCompositePositionTolerance.GetMaxToleranceLowerTier

Gets whether the maximum tolerance is set in the lower tier for this DimXpert composite position tolerance.

## Signature

```csharp
System.Boolean GetMaxToleranceLowerTier(out System.Boolean IsMax, out System.Double Tolerance)
```

## Parameters

- `IsMax` (System.Boolean): True if the maximum tolerance is set in the lower tier; false otherwise
- `Tolerance` (System.Double): Maximum tolerance in lower tier

## Return Value

True if the method call is successful; false otherwise

## Remarks

The second row of the Geometric Tolerance Properties dialog comes into play for composite tolerances. This lower tier property is set in the second row of the dialog.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
