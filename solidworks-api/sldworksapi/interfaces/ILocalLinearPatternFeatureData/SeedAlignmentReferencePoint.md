---
type: property
interface: ILocalLinearPatternFeatureData
member: SeedAlignmentReferencePoint
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
readonly: false
---

# ILocalLinearPatternFeatureData.SeedAlignmentReferencePoint

Gets or sets the type of reference point with which to align each pattern instance to the seed feature.

## Signature

```csharp
System.Int32 SeedAlignmentReferencePoint {get; set;}
```

## Return Value

Seed alignment reference point as defined in swSeedAlignmentReferencePoint_e

## Remarks

This property is valid only if ILocalLinearPatternFeatureData::AlignToSeed is true.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0
