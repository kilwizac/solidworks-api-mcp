---
type: property
interface: ICalloutVariable
member: FitTextHeight
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# ICalloutVariable.FitTextHeight

Gets or sets the height of the fit tolerance font in a hole callout.

## Signature

```csharp
System.Double FitTextHeight {get; set;}
```

## Return Value

Height of the fit tolerance font

## Remarks

This property supports fit and fit-with-tolerance types only.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `ICalloutVariable.TextHeight`
- `ICalloutVariable.HoleFit`
- `ICalloutVariable.ShaftFit`
