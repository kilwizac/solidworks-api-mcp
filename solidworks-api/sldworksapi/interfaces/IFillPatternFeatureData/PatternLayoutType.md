---
type: property
interface: IFillPatternFeatureData
member: PatternLayoutType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.PatternLayoutType

Gets or sets the layout of the pattern instances within the fill boundary of this fill pattern feature.

## Signature

```csharp
System.Int32 PatternLayoutType {get; set;}
```

## Return Value

Fill pattern layout type as defined in swPatternLayoutType_e

## Remarks

After specifying this property, specify the following:
- IFillPatternFeatureData::Margins
- IFillPatternFeatureData::PatternDirection
- IFillPatternFeatureData::GeometryPattern
- IFillPatternFeatureData::PropagateVisualProperty
- IFillPatternFeatureData::FeaturesToPatternType

Specify other properties as required by the settings above.

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)
