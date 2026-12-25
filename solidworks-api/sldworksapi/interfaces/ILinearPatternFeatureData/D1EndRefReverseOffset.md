---
type: property
interface: ILinearPatternFeatureData
member: D1EndRefReverseOffset
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.D1EndRefReverseOffset

Gets or sets whether to reverse the offset from the up-to-reference geometry in Direction 1 of this linear pattern feature.

## Signature

```csharp
System.Boolean D1EndRefReverseOffset {get; set;}
```

## Return Value

True to reverse ILinearPatternFeatureData::D1EndRefOffset from ILinearPatternFeatureData::D1EndReference, false to not

## Remarks

This property is valid only if ILinearPatternFeatureData::D1EndCondition is set to swPatternEndCondition_e.swPatternEndCondition_UpToReference.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
