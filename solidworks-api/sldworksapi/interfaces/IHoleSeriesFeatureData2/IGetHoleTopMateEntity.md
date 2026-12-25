---
type: method
interface: IHoleSeriesFeatureData2
member: IGetHoleTopMateEntity
returns: Entity
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
---

# IHoleSeriesFeatureData2.IGetHoleTopMateEntity

Gets the entity to which the top of the hole is mated in this hole series.

## Signature

```csharp
Entity IGetHoleTopMateEntity(System.Int32 HoleInstance, System.Int16 HoleType)
```

## Parameters

- `HoleInstance` (System.Int32): Index number of the hole whose entity you want
- `HoleType` (System.Int16): Type of hole as defined by swWzdHoleTypes_e

## Return Value

Entity to which the top of the hole is mated

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## See Also

- `IHoleSeriesFeatureData2.GetHoleTopMateEntity`
- `IHoleSeriesFeatureData2.GetHoleBottomMateEntity`
- `IHoleSeriesFeatureData2.IGetHoleBottomMateEntity`
