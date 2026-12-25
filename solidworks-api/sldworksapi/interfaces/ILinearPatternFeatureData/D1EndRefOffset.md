---
type: property
interface: ILinearPatternFeatureData
member: D1EndRefOffset
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.D1EndRefOffset

Gets or sets the distance of the last pattern instance from the up-to reference geometry in Direction 1 of this linear pattern feature.

## Signature

```csharp
System.Double D1EndRefOffset {get; set;}
```

## Return Value

Offset of last pattern instance from ILinearPatternFeatureData::D1EndReference

## Remarks

This property is valid only if ILinearPatternFeatureData::D1EndCondition is set to swPatternEndCondition_e.swPatternEndCondition_UpToReference.

Whether to offset instance geometry or a centroid is governed by ILinearPatternFeatureData::D1EndUseSeedReference.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
