---
type: property
interface: IDimensionTolerance
member: FitType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# IDimensionTolerance.FitType

Gets or sets the fit type for this dimension fit tolerance.

## Signature

```csharp
System.Int32 FitType {get; set;}
```

## Return Value

Fit type as defined in swFitType_e

## Remarks

This property is only available when the type of tolerance is swTolType_e:
- swTolFIT,
- swTolFITTOLONLY, or
- swTolFITWITHTOL.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## Examples

- [Get Dimension Tolerance (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Tolerance_Example_CSharp.htm)
- [Get Dimension Tolerance (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Tolerance_Example_VBNET.htm)
- [Get Dimension Tolerance (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Dimension_Tolerance_Example_VB.htm)

## See Also

- `IDimensionTolerance.GetFitFontHeight`
- `IDimensionTolerance.GetFitFontScale`
- `IDimensionTolerance.GetFitFontUseDimension`
- `IDimensionTolerance.GetFitFontUseScale`
- `IDimensionTolerance.GetHoleFitValue`
- `IDimensionTolerance.GetShaftFitValue`
- `IDimensionTolerance.SetFitFont`
- `IDimensionTolerance.SetFitValues`
- `IDimensionTolerance.FitDisplayStyle`
