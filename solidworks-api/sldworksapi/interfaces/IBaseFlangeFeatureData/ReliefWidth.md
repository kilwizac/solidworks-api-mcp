---
type: property
interface: IBaseFlangeFeatureData
member: ReliefWidth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [features]
readonly: true
---

# IBaseFlangeFeatureData.ReliefWidth

Gets the bend relief width for this base flange feature.

## Signature

```csharp
System.Double ReliefWidth {get;}
```

## Return Value

Bend relief width

## Remarks

This property is valid when:
- IBaseFlangeFeatureData::UseReliefRatio returns false,

- and -

- IBaseFlangeFeatureData::ReliefType is swSheetMetalReliefTypes_e.swSheetMetalReliefRectangular or swSheetMetalReliefTypes_e.swSheetMetalReliefObround.

The relief width is set during the initialization of this base flange and cannot be changed.

## Availability

SOLIDWORKS 2022 SP0 and later

## Examples

- [IBaseFlangeFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IBaseFlangeFeatureData.html)
