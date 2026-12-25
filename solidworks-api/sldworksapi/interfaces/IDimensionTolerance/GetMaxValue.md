---
type: method
interface: IDimensionTolerance
member: GetMaxValue
returns: System.Double
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [dimensions]
---

# IDimensionTolerance.GetMaxValue

Obsolete. Superseded by IDimensionTolerance::GetMaxValue2.

## Signature

```csharp
System.Double GetMaxValue()
```

## Return Value

Tolerance maximum value

## Remarks

Depending on the tolerance type, the tolerance minimum and maximum values might not be visible.

To:
- get the tolerance minimum value, use IDimensionTolerance::GetMinValue.
- set the tolerance values, use IDimensionTolerance::SetValues.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
