---
type: property
interface: ILinearPatternFeatureData
member: D2EndRefReverseOffset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.D2EndRefReverseOffset

Gets or sets whether to reverse the offset from the up-to-reference geometry in Direction 2 of this bidirectional linear pattern feature.

## Signature

```csharp
System.Boolean D2EndRefReverseOffset {get; set;}
```

## Return Value

True to reverse ILinearPatternFeatureData::D2EndRefOffset from ILinearPatternFeatureData::D2EndReference, false to not

## Remarks

This property is valid only if ILinearPatternFeatureData::D2EndCondition is set to swPatternEndCondition_e.swPatternEndCondition_UpToReference.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
