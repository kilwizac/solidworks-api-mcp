---
type: property
interface: ICalloutVariable
member: HoleFit
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# ICalloutVariable.HoleFit

Gets or sets the fit tolerance in a hole callout.

## Signature

```csharp
System.String HoleFit {get; set;}
```

## Return Value

Fit tolerance

## Remarks

Depending on the tolerance type, tolerance fit might not be visible. You cannot set tolerance fit if the tolerance type is swTolType_e.swTolNONE.

To see the effects of setting tolerance fit, use IModelView::GraphicsRedraw.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `ICalloutVariable.FitDisplayStyle`
- `ICalloutVariable.FitTextHeight`
- `ICalloutVariable.FitTextScale`
- `ICalloutVariable.FitType`
- `ICalloutVariable.FitUseTextScale`
- `ICalloutVariable.ShaftFit`
- `IDimensionTolerance.GetHoleFitValue`
- `IDimensionTolerance.SetFitValues`
