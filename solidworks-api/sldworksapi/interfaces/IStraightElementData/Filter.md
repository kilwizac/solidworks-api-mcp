---
type: property
interface: IStraightElementData
member: Filter
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [features]
readonly: false
---

# IStraightElementData.Filter

Gets or sets the filter for this straight hole element.

## Signature

```csharp
System.Int32 Filter {get; set;}
```

## Return Value

Filter as defined in swStraightHoleFilter_e

## Remarks

This property is valid only if IAdvancedHoleElementData::Standard is set to swWzdHoleStandards_e:
- swStandardPEMInch

- or -

- swStandardPEMMetric

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0
