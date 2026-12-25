---
type: property
interface: IStraightElementData
member: FitType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IStraightElementData.FitType

Gets or sets the fit type for this straight hole element.

## Signature

```csharp
System.Int32 FitType {get; set;}
```

## Return Value

Fit type as defined in swStraightHoleFitType_e

## Remarks

This property is valid only if IAdvancedHoleElementData::FastenerType is set to swWzdHoleStandardFastenerTypes_e.swStandard*ScrewClearances.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
