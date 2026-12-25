---
type: method
interface: IDimensionTolerance
member: GetFitFontScale
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
---

# IDimensionTolerance.GetFitFontScale

Gets the ratio of the height of the fit tolerance font to the height of the dimension font.

## Signature

```csharp
System.Double GetFitFontScale()
```

## Return Value

Ratio of the height of the fit tolerance font to the height of the dimension font

## Remarks

If IDimensionTolerance::GetFitFontUseDimension is true, then the value returned by the IDimensionTolerance::GetFitFontUseScale is true and the value returned by IDimensionTolerance::GetFitFontScale method is 1.0.

To get other fit tolerance font information, use IDimensionTolerance::GetFitFontHeight.

To set the fit tolerance font information, use IDimensionTolerance::SetFitFont.

This method deals with the fit tolerance font information, not the tolerance font information. To get or set tolerance information, use IDimensionTolerance::GetFontUseDimension, IDimensionTolerance::GetFontUseScale, IDimensionTolerance::GetFontScale, IDimensionTolerance::GetFontHeight, and IDimensionTolerance::SetFont.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Dimension Tolerance (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Tolerance_Example_CSharp.htm)
- [Get Dimension Tolerance (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Tolerance_Example_VBNET.htm)
- [Get Dimension Tolerance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Tolerance_Example_VB.htm)

## See Also

- `IDimensionTolerance.FitDisplayStyle`
- `IDimensionTolerance.FitType`
- `IDimensionTolerance.GetShaftFitValue`
- `IDimensionTolerance.GetHoleFitValue`
- `IDimensionTolerance.SetFitValues`
