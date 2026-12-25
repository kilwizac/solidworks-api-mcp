---
type: property
interface: ICalloutVariable
member: FitType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2016 SP0
categories: [dimensions]
readonly: false
---

# ICalloutVariable.FitType

Gets or sets the fit type for this hole callout.

## Signature

```csharp
System.Int32 FitType {get; set;}
```

## Return Value

Fit type as defined in swFitType_e

## Remarks

This property is only available when the type of tolerance is swTolType_e:
- swTolFIT,
- swTolFITTOLONLY, or
- swTolFITWITHTOL.

## Availability

SOLIDWORKS 2016 FCS, Revision Number 24.0

## See Also

- `ICalloutVariable.HoleFit`
- `ICalloutVariable.ShaftFit`
