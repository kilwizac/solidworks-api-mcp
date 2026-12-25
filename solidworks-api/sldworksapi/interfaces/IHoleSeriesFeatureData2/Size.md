---
type: property
interface: IHoleSeriesFeatureData2
member: Size
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: true
---

# IHoleSeriesFeatureData2.Size

Gets the fastener size in the specified part in this hole series.

## Signature

```csharp
System.String Size(System.Int32 HoleSeriesWhichPart) {get;}
```

## Parameters

- `HoleSeriesWhichPart` (System.Int32): Which part the hole series passes through as defined by swHoleSeriesWhichParts_e

## Return Value

Fastener size

## Availability

SOLIDWORKS 2014 FCS, Revision Number 22.0

## Examples

See the examples in IHoleSeriesFeatureData2.
