---
type: property
interface: IBaseFlangeFeatureData
member: ReliefDepth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: true
---

# IBaseFlangeFeatureData.ReliefDepth

Gets the bend relief depth for this base flange feature.

## Signature

```csharp
System.Double ReliefDepth {get;}
```

## Return Value

Bend relief depth

## Remarks

This property is valid when:
- IBaseFlangeFeatureData::UseReliefRatio returns false,

- and -

- IBaseFlangeFeatureData::ReliefType is swSheetMetalReliefTypes_e.swSheetMetalReliefRectangular or swSheetMetalReliefTypes_e.swSheetMetalReliefObround.

The relief depth is set during the initialization of this base flange and cannot be changed.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IBaseFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBaseFlangeFeatureData.html)
