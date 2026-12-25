---
type: property
interface: IHoleSeriesFeatureData2
member: Type
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: true
---

# IHoleSeriesFeatureData2.Type

Gets the type of fastener in the specified part in this hole series.

## Signature

```csharp
System.Int32 Type(System.Int32 HoleSeriesWhichPart) {get;}
```

## Parameters

- `HoleSeriesWhichPart` (System.Int32): Which part the hole series passes through as defined by swHoleSeriesWhichParts_e

## Return Value

Type of fastener as defined by swWzdHoleStandardFastenerTypes_e

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IHoleSeriesFeatureData2](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IHoleSeriesFeatureData2.html)
