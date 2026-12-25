---
type: property
interface: IFillPatternFeatureData
member: NoOfInstances
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.NoOfInstances

Gets or sets the number of instances per loop or side of the layout of this fill pattern feature.

## Signature

```csharp
System.Int32 NoOfInstances {get; set;}
```

## Return Value

Number of instances per loop or side of the pattern layout

## Remarks

This property is valid only if both are true:
- IFillPatternFeatureData::LayoutSpacingType = swPatternLayoutSpacingType_e.swPatternLayoutInstances

And:
- IFillPatternFeatureData::PatternLayoutType is set to one of the following:
  - swPatternLayoutType_e.swPatternLayoutCircular
  - swPatternLayoutType_e.swPatternLayoutPolygon
  - swPatternLayoutType_e.swPatternLayoutSquare

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)
