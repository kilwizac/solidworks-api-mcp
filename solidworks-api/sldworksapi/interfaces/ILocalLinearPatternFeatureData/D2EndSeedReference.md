---
type: property
interface: ILocalLinearPatternFeatureData
member: D2EndSeedReference
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [features]
readonly: false
---

# ILocalLinearPatternFeatureData.D2EndSeedReference

Gets or sets the seed feature geometry to offset from the up-to reference geometry in Direction 2 of this bidirectional linear component pattern feature.

## Signature

```csharp
System.Object D2EndSeedReference {get; set;}
```

## Return Value

Seed geometry (vertex, edge, face, or plane) to offset from ILocalLinearPatternFeatureData::D2EndReference

## Remarks

This property is valid only if:
- ILocalLinearPatternFeatureData::D2EndCondition is set to swPatternEndCondition_e.swPatternEndCondition_UpToReference,

- and -

- ILocalLinearPatternFeatureData::D2EndUseSeedReference is true.

To pre-select, use selection Mark = 2048.

See Accessing Selections that Define Features for additional details on using this property.

For more information, see the Linear Component Pattern PropertyManager topic in the SOLIDWORKS Design user-interface help.

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `ILocalLinearPatternFeatureData.D2EndSeedReferenceType`
