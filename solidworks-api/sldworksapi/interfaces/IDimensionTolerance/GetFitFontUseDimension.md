---
type: method
interface: IDimensionTolerance
member: GetFitFontUseDimension
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
---

# IDimensionTolerance.GetFitFontUseDimension

Gets whether the fit tolerance font is the same size as the dimension font.

## Signature

```csharp
System.Boolean GetFitFontUseDimension()
```

## Return Value

True if the fit tolerance font is the same size as the dimension font, false if not

## Remarks

To get other fit tolerance font information, use IDimensionTolerance::GetFitFontUseScale,
IDimensionTolerance::GetFitFontScale, and IDimensionTolerance::GetFitFontHeight.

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
- `IDimensionTolerance.GetHoleFitValue`
- `IDimensionTolerance.GetShaftFitValue`
- `IDimensionTolerance.SetFitValues`
