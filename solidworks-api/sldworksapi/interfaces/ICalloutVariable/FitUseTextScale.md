---
type: property
interface: ICalloutVariable
member: FitUseTextScale
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# ICalloutVariable.FitUseTextScale

Gets or sets whether to use the fit tolerance font scale value in a hole callout.

## Signature

```csharp
System.Boolean FitUseTextScale {get; set;}
```

## Return Value

True to use the fit tolerance font scale value, false to not

## Remarks

Use ICalloutVariable::FitTextScale to get or set the fit tolerance font scale value in a hole callout.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `ICalloutVariable.TextScale`
- `ICalloutVariable.UseTextScale`
- `ICalloutVariable.HoleFit`
- `ICalloutVariable.ShaftFit`
