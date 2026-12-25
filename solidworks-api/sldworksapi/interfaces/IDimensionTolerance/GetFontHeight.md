---
type: method
interface: IDimensionTolerance
member: GetFontHeight
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
---

# IDimensionTolerance.GetFontHeight

Gets the height of the tolerance font.

## Signature

```csharp
System.Double GetFontHeight()
```

## Return Value

Height of the tolerance font in system units

## Remarks

This value is used only if IDimensionTolerance::GetFontUseDimension and IDimensionTolerance::GetFontUseScale
are false.

To get other tolerance font information, use IDimensionTolerance::GetFontScale.

To set the tolerance font information, use IDimensionTolerance::SetFont.

This method deals with the tolerance font information, not the fit tolerance font information. To get or set fit tolerance information, use IDimensionTolerance::GetFitFontUseDimension, IDimensionTolerance::GetFitFontUseScale, IDimensionTolerance::GetFitFontScale, IDimensionTolerance::GetFitFontHeight, and IDimensionTolerance::SetFitFont.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Get Dimension Tolerance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Tolerance_Example_VB.htm)
- [Get Dimension Tolerance (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Tolerance_Example_VBNET.htm)
- [Get Dimension Tolerance (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Tolerance_Example_CSharp.htm)
