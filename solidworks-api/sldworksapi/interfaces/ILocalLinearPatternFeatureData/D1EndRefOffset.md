---
type: property
interface: ILocalLinearPatternFeatureData
member: D1EndRefOffset
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
readonly: false
---

# ILocalLinearPatternFeatureData.D1EndRefOffset

Gets or sets the offset from a reference entity in Direction 1 of this linear component pattern feature.

## Signature

```csharp
System.Double D1EndRefOffset {get; set;}
```

## Return Value

Offset of a pattern instance or centroid from ILocalLinearPatternFeatureData::D1EndReference

## Remarks

This property is valid only if ILocalLinearPatternFeatureData::D1EndCondition is set to swPatternEndCondition_e.swPatternEndCondition_UpToReference.

The pattern instance or centroid to offset is:
- Specified by ILocalLinearPatternFeatureData::D1EndSeedReference.
- Governed by ILocalLinearPatternFeatureData::D1EndUseSeedReference.

See Accessing Selections that Define Features for additional details on using this property.

For more information, see the Linear Component Pattern PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
