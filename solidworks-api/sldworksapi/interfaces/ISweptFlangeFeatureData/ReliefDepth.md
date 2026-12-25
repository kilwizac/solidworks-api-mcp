---
type: property
interface: ISweptFlangeFeatureData
member: ReliefDepth
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.ReliefDepth

Gets or sets the bend relief depth for this swept flange feature.

## Signature

```csharp
System.Double ReliefDepth {get; set;}
```

## Return Value

Bend relief depth

## Remarks

This property is valid:
- If ISweptFlangeFeatureData::UseReliefRatio is false,

- and -

- For regular swept flanges, but for cylindrical or conical swept flanges only during creation,

- and -

- When ISweptFlangeFeatureData::ReliefType is swSheetMetalReliefTypes_e.swSheetMetalReliefRectangular or swSheetMetalReliefTypes_e.swSheetMetalReliefObround.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29
