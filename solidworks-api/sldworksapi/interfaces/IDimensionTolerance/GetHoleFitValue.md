---
type: method
interface: IDimensionTolerance
member: GetHoleFitValue
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
---

# IDimensionTolerance.GetHoleFitValue

Gets the tolerance hole fit value.

## Signature

```csharp
System.String GetHoleFitValue()
```

## Return Value

Tolerance hole fit value

## Remarks

Depending on the type of fit tolerance, to:
- get the tolerance shaft fit value, use IDimensionTolerance::GetShaftFitValue.
- set the tolerance fit values, use IDimensionTolerance::SetFitValues.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IDimensionTolerance.FitType`
- `ICalloutVariable.HoleFit`
