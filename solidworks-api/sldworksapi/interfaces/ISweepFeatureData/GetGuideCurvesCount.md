---
type: method
interface: ISweepFeatureData
member: GetGuideCurvesCount
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ISweepFeatureData.GetGuideCurvesCount

Gets a number of guide curves for this sweep feature.

## Signature

```csharp
System.Int16 GetGuideCurvesCount()
```

## Return Value

Number of guide curves

## Remarks

This method is not valid if:
- ISweepFeatureData::Direction is set to swSweepDirection_e.swSweepBiDirectional.

- or -

- ISweepFeatureData::TwistControlType is set to swTwistControlType_e.swTwistControlConstantTwistAlongPath.

Call this method before calling ISweepFeatureData::IGetGuideCurves to get the size of the array for that method.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISweepFeatureData.GetGuideCurvesType`
- `ISweepFeatureData.IGetGuideCurves`
- `ISweepFeatureData.IGetGuideCurvesType`
- `ISweepFeatureData.ISetGuideCurves`
- `ISweepFeatureData.GuideCurves`
- `ISweepFeatureData.MergeSmoothFaces`
