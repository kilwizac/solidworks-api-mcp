---
type: method
interface: IDimensionTolerance
member: GetShaftFitValue
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [dimensions]
---

# IDimensionTolerance.GetShaftFitValue

Gets the tolerance shaft fit value.

## Signature

```csharp
System.String GetShaftFitValue()
```

## Return Value

Tolerance shaft fit value

## Remarks

Depending on the type of fit tolerance, to:
- get the tolerance hole fit value, use IDimensionTolerance::GetHoleFitValue.
- set the tolerance fit values, use IDimensionTolerance::SetFitValues.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ICalloutVariable.ShaftFit`
- `IDimensionTolerance.FitType`
