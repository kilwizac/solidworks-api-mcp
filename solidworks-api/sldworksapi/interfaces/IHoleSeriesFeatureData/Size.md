---
type: property
interface: IHoleSeriesFeatureData
member: Size
returns: System.String
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [features]
readonly: true
---

# IHoleSeriesFeatureData.Size

Obsolete. Superseded by IHoleSeriesFeatureData2::Size.

## Signature

```csharp
System.String Size(System.Int32 HoleSeriesWhichPart) {get;}
```

## Parameters

- `HoleSeriesWhichPart` (System.Int32): Which part the hole series passes through as defined by swHoleSeriesWhichParts_e

## Return Value

Fastener size

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IHoleSeriesFeatureData.FastenerBottomHoleType`
- `IHoleSeriesFeatureData.FastenerDefaultUnits`
- `IHoleSeriesFeatureData.FastenerHoleCount`
- `IHoleSeriesFeatureData.FastenerTopHoleType`
- `IHoleSeriesFeatureData.Type`
