---
type: method
interface: IDimensionTolerance
member: GetMinValue
returns: System.Double
docset: sldworksapi
deprecated: true
since_version: 2006 SP0
categories: [dimensions]
---

# IDimensionTolerance.GetMinValue

Obsolete. Superseded by IDimensionTolerance::GetMinValue2.

## Signature

```csharp
System.Double GetMinValue()
```

## Return Value

Tolerance minimum value

## Remarks

Depending on the tolerance type, the tolerance minimum and maximum values might not be visible.

To:
- get the tolerance maximum value, use IDimensionTolerance::GetMaxValue.
- set the tolerance values, use IDimensionTolerance::SetValues.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0
