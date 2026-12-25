---
type: property
interface: ICalloutVariable
member: TextScale
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# ICalloutVariable.TextScale

Gets or sets the value with which to scale the tolerance font for a hole callout.

## Signature

```csharp
System.Double TextScale {get; set;}
```

## Return Value

0.0 <= value with which to scale the tolerance font <= 10.0

## Remarks

Set ICalloutVariable::UseTextScale to true to enable setting this property.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `ICalloutVariable.FitTextScale`
- `ICalloutVariable.FitUseTextScale`
