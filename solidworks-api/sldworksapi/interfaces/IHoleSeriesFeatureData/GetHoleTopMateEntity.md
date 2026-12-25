---
type: method
interface: IHoleSeriesFeatureData
member: GetHoleTopMateEntity
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [features]
---

# IHoleSeriesFeatureData.GetHoleTopMateEntity

Obsolete. Superseded by IHoleSeriesFeatureData2::GetHoleTopMateEntity.

## Signature

```csharp
System.Object GetHoleTopMateEntity(System.Int32 HoleInstance, System.Int16 HoleType)
```

## Parameters

- `HoleInstance` (System.Int32): Index number of the hole whose entity you want
- `HoleType` (System.Int16): Type of hole as defined by swWzdHoleTypes_e

## Return Value

Entity to which the top of the hole is mated

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IHoleSeriesFeatureData.IGetHoleTopMateEntity`
- `IHoleSeriesFeatureData.GetHoleBottomMateEntity`
- `IHoleSeriesFeatureData.IGetHoleBottomMateEntity`
