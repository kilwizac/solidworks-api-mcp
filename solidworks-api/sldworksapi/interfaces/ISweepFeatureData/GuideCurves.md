---
type: property
interface: ISweepFeatureData
member: GuideCurves
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
readonly: false
---

# ISweepFeatureData.GuideCurves

Gets or sets the guide curves for this sweep feature.

## Signature

```csharp
System.Object GuideCurves {get; set;}
```

## Return Value

Array of guide curves, edges, lines, or arcs

## Remarks

This property is not valid if:
- ISweepFeatureData::Direction is set to swSweepDirection_e.swSweepBiDirectional.

- or -

- ISweepFeatureData::TwistControlType is set to swTwistControlType_e.swTwistControlConstantTwistAlongPath.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISweepFeatureData.GetGuideCurvesCount`
- `ISweepFeatureData.GetGuideCurvesType`
- `ISweepFeatureData.IGetGuideCurves`
- `ISweepFeatureData.IGetGuideCurvesType`
- `ISweepFeatureData.ISetGuideCurves`
- `ISweepFeatureData.MergeSmoothFaces`
