---
type: method
interface: IDimXpertCompositePositionTolerance
member: GetMaxTolerance
returns: System.Boolean
docset: swdimxpert
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# IDimXpertCompositePositionTolerance.GetMaxTolerance

Gets the maximum tolerance for this DimXpert composite position tolerance.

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
