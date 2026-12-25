---
type: property
interface: ICalloutVariable
member: FitDisplayStyle
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# ICalloutVariable.FitDisplayStyle

Gets or sets how fit tolerance is displayed in a hole callout.

## Signature

```csharp
System.Int32 FitDisplayStyle {get; set;}
```

## Return Value

Fit tolerance display style as defined in swFitTolDisplay_e

## Remarks

To see the effects of changing the fit tolerance display style, use IModelView::GraphicsRedraw.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `IDimensionTolerance.FitDisplayStyle`
- `ICalloutVariable.HoleFit`
- `ICalloutVariable.ShaftFit`
- `ICalloutVariable.FitTextHeight`
