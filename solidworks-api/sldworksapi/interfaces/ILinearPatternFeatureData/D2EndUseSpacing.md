---
type: property
interface: ILinearPatternFeatureData
member: D2EndUseSpacing
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.D2EndUseSpacing

Gets or sets whether to use spacing or a number of pattern instances when offsetting up-to reference geometry in Direction 2 for this bidirectional linear pattern feature.

## Signature

```csharp
System.Boolean D2EndUseSpacing {get; set;}
```

## Return Value

True to use spacing, false to use number of pattern instances in Direction 2

## Remarks

This property is valid only if ILinearPatternFeatureData::D2EndCondition is set to swPatternEndCondition_e.swPatternEndCondition_UpToReference.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
