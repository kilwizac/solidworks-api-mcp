---
type: property
interface: IFillPatternFeatureData
member: StaggerAngle
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2014 SP0
categories: [features]
readonly: false
---

# IFillPatternFeatureData.StaggerAngle

Gets or sets the angle by which to stagger the rows of pattern instances in the perforation layout of this fill pattern feature.

## Signature

```csharp
System.Double StaggerAngle {get; set;}
```

## Return Value

Stagger angle for perforation layout

## Remarks

This property is valid only if IFillPatternFeatureData::PatternLayoutType = swPatternLayoutType_e.swPatternLayoutPerforation

## Availability

SOLIDWORKS 2014 SP0 and later

## Examples

- [IFillPatternFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IFillPatternFeatureData.html)
