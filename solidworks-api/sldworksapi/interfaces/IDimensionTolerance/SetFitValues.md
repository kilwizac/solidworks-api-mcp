---
type: method
interface: IDimensionTolerance
member: SetFitValues
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
---

# IDimensionTolerance.SetFitValues

Sets the tolerance hole fit and shaft fit values.

## Signature

```csharp
System.Boolean SetFitValues(System.String HoleFit, System.String ShaftFit)
```

## Parameters

- `HoleFit` (System.String): Tolerance hole fit value
- `ShaftFit` (System.String): Tolerance shaft fit value

## Return Value

True if the setting of the fit values is successful, false if not

## Remarks

| To get tolerance... | Use... |
|---|---|
| Hole fit value | IDimensionTolerance::GetHoleFitValue |
| Shaft fit value | IDimensionTolerance::GetShaftFitValue |

To see the effects of changing the tolerance fit values, use IModelDoc2::GraphicsRedraw2.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IDimensionTolerance.FitType`
- `ICalloutVariable.HoleFit`
- `ICalloutVariable.ShaftFit`
