---
type: method
interface: IHoleSeriesFeatureData
member: IGetHoleBottomMateEntity
returns: Entity
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [features]
---

# IHoleSeriesFeatureData.IGetHoleBottomMateEntity

Obsolete. Superseded by IHoleSeriesFeatureData2::IGetHoleBottomMateEntity.

## Signature

```csharp
Entity IGetHoleBottomMateEntity(System.Int32 HoleInstance, System.Int16 HoleType)
```

## Parameters

- `HoleInstance` (System.Int32): Index number of the hole whose entity you want
- `HoleType` (System.Int16): Type of hole as defined by swWzdHoleTypes_e

## Return Value

Entity to which the bottom of the hole is mated

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IHoleSeriesFeatureData.GetHoleBottomMateEntity`
- `IHoleSeriesFeatureData.GetHoleTopMateEntity`
- `IHoleSeriesFeatureData.IGetHoleTopMateEntity`
