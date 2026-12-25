---
type: method
interface: ISweepFeatureData
member: GetGuideCurvesType
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP3
categories: [features]
---

# ISweepFeatureData.GetGuideCurvesType

Gets the type of guide curves in this sweep feature.

## Signature

```csharp
System.Object GetGuideCurvesType()
```

## Return Value

Array of longs or integers representing the types of guide curves as defined in swSelectType_e

## Remarks

This method is not valid if:
- ISweepFeatureData::Direction is set to swSweepDirection_e.swSweepBiDirectional.

- or -

- ISweepFeatureData::TwistControlType is set to swTwistControlType_e.swTwistControlConstantTwistAlongPath.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus SP3 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.GetGuideCurvesCount`
- `ISweepFeatureData.IGetGuideCurves`
- `ISweepFeatureData.IGetGuideCurvesType`
- `ISweepFeatureData.ISetGuideCurves`
- `ISweepFeatureData.MergeSmoothFaces`
