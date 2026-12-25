---
type: property
interface: ISplitLineFeatureData
member: PullDirectionType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: true
---

# ISplitLineFeatureData.PullDirectionType

Gets the type of entity indicating the direction of pull for this split line feature.

## Signature

```csharp
System.Int32 PullDirectionType {get;}
```

## Return Value

Type of entity as defined in swSelectType_e:
- swSelDATUMAXES
- swSelEDGES
- swSelFACES
- swSelDATUMPLANES
- swSelDATUMPOINT
- swSelVERTICES

## Remarks

Before calling this property, call ISplitLineFeatureData::PullDirectionBase to get the entity that indicates the pull direction.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.ReverseDirection`
- `ISplitLineFeatureData.SingleDirection`
