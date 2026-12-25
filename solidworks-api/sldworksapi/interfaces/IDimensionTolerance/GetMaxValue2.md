---
type: method
interface: IDimensionTolerance
member: GetMaxValue2
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP3
categories: [dimensions]
---

# IDimensionTolerance.GetMaxValue2

Gets the tolerance maximum value.

## Signature

```csharp
System.Int32 GetMaxValue2(out System.Double ToleranceValue)
```

## Parameters

- `ToleranceValue` (System.Double): Tolerance maximum value

## Return Value

Status of tolerance maximum value as defined in swDimensionToleranceWarning_e

## Remarks

Depending on the tolerance type, the tolerance minimum and maximum values might not be visible.

To:
- get the tolerance minimum value, use IDimensionTolerance::GetMinValue2.
- set the tolerance values, use IDimensionTolerance::SetValues2.

## Availability

SOLIDWORKS 2015 SP3, Revision Number 23.3

## Examples

- [Get Dimension Tolerance (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Tolerance_Example_CSharp.htm)
- [Get Dimension Tolerance (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Tolerance_Example_VBNET.htm)
- [Get Dimension Tolerance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Tolerance_Example_VB.htm)
