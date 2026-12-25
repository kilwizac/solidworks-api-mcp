---
type: property
interface: IHoleSeriesFeatureData
member: Type
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [features]
readonly: true
---

# IHoleSeriesFeatureData.Type

Obsolete. Superseded by IHoleSeriesFeatureData2::Type.

## Signature

```csharp
System.Int32 Type(System.Int32 HoleSeriesWhichPart) {get;}
```

## Parameters

- `HoleSeriesWhichPart` (System.Int32): Which part the hole series passes through as defined by swHoleSeriesWhichParts_e

## Return Value

Type of fastener as defined by swWzdHoleStandardFastenerTypes_e

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IHoleSeriesFeatureData.FastenerBottomHoleType`
- `IHoleSeriesFeatureData.FastenerDefaultUnits`
- `IHoleSeriesFeatureData.FastenerHoleCount`
- `IHoleSeriesFeatureData.FastenerTopHoleType`
- `IHoleSeriesFeatureData.Size`
