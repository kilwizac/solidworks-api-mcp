---
type: property
interface: IDimensionTolerance
member: FitDisplayStyle
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
readonly: false
---

# IDimensionTolerance.FitDisplayStyle

Gets or sets how this dimension fit tolerance is displayed.

## Signature

```csharp
System.Int32 FitDisplayStyle {get; set;}
```

## Return Value

Fit tolerance display style as defined in swFitTolDisplay_e

## Remarks

Use ICalloutVariable::FitDisplayStyle for multiple callouts in a display dimension for a hole.

To see the effects of changing the fit tolerance display style, use IModelDoc2::GraphicsRedraw2.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IDimensionTolerance.FitType`
- `IDimensionTolerance.GetFitFontHeight`
- `IDimensionTolerance.GetFitFontScale`
- `IDimensionTolerance.GetFitFontUseDimension`
- `IDimensionTolerance.GetFitFontUseScale`
- `IDimensionTolerance.GetHoleFitValue`
- `IDimensionTolerance.GetShaftFitValue`
- `IDimensionTolerance.SetFitFont`
- `IDimensionTolerance.SetFitValues`
