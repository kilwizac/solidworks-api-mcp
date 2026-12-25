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

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the examples in IHoleSeriesFeatureData2.
