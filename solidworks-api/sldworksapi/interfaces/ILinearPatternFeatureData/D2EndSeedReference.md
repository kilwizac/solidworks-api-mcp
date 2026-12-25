---
type: property
interface: ILinearPatternFeatureData
member: D2EndSeedReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.D2EndSeedReference

Gets or sets the seed feature geometry to offset from the up-to reference geometry in Direction 2 of this bidirectional linear pattern feature.

## Signature

```csharp
System.Object D2EndSeedReference {get; set;}
```

## Return Value

Seed geometry (vertex, edge, face, or plane) to offset from ILinearPatternFeatureData::D2EndReference

## Remarks

This property is valid only if ILinearPatternFeatureData::D2EndCondition is set to swPatternEndCondition_e.swPatternEndCondition_UpToReference.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0
