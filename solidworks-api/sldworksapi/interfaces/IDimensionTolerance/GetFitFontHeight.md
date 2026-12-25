---
type: method
interface: IDimensionTolerance
member: GetFitFontHeight
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
---

# IDimensionTolerance.GetFitFontHeight

Gets the height of the fit tolerance font.

## Signature

```csharp
System.Double GetFitFontHeight()
```

## Return Value

Height of the fit tolerance font in system units

## Remarks

This value is used only if the IDimensionTolerance::GetFitFontUseDimension and IDimensionTolerance::GetFitFontUseScale are false.

To get other tolerance fit font information, use IDimensionTolerance::GetFitFontScale.

To set the tolerance font information, use IDimensionTolerance::SetFitFont.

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
