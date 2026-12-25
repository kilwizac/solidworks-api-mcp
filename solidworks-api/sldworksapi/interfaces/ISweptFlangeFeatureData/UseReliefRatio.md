---
type: property
interface: ISweptFlangeFeatureData
member: UseReliefRatio
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2021 SP0
categories: [features]
readonly: false
---

# ISweptFlangeFeatureData.UseReliefRatio

Gets or sets whether to use the relief ratio in this swept flange feature.

## Signature

```csharp
System.Boolean UseReliefRatio {get; set;}
```

## Return Value

True to use the relief ratio, false to not

## Remarks

This property is valid:
- If ISweptFlangeFeatureData::UseDefaultBendRelief is false,

- and -

- For regular swept flanges, but for cylindrical/conical swept flanges only during creation,

- and -

- When ISweptFlangeFeatureData::ReliefType is swSheetMetalReliefTypes_e.swSheetMetalReliefRectangular or swSheetMetalReliefTypes_e.swSheetMetalReliefObround.

If this property is:
- True, then use ISweptFlangeFeatureData::ReliefRatio to set a ratio of bend relief width to bend relief depth.
- False, then specify ISweptFlangeFeatureData::ReliefWidth and ISweptFlangeFeatureData::ReliefDepth.

## Availability

SOLIDWORKS 2021 FCS, Revision Number 29
