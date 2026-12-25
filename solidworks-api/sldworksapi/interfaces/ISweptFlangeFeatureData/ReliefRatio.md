---
type: property
interface: ISweptFlangeFeatureData
member: ReliefRatio
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.ReliefRatio

Gets or sets the bend relief ratio for this swept flange feature.

## Signature

```csharp
System.Double ReliefRatio {get; set;}
```

## Return Value

Ratio of bend relief width to bend relief depth

## Remarks

This property is valid:
- For regular swept flanges, but for cylindrical or conical swept flanges only during creation,
- When ISweptFlangeFeatureData::UseReliefRatio is true,

- and -

- When ISweptFlangeFeatureData::ReliefType is swSheetMetalReliefTypes_e.swSheetMetalReliefRectangular or swSheetMetalReliefTypes_e.swSheetMetalReliefObround.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29
