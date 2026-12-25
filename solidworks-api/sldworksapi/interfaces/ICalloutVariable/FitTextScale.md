---
type: property
interface: ICalloutVariable
member: FitTextScale
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# ICalloutVariable.FitTextScale

Gets or sets the value with which to scale the fit tolerance font in a hole callout.

## Signature

```csharp
System.Double FitTextScale {get; set;}
```

## Return Value

0.0 <= value with which to scale the fit tolerance font <= 10.0

## Remarks

This property supports fit and fit-with-tolerance types only.

Set ICalloutVariable::FitUseTextScale to true to enable setting this property.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `ICalloutVariable.TextScale`
- `ICalloutVariable.UseTextScale`
- `ICalloutVariable.HoleFit`
- `ICalloutVariable.ShaftFit`
