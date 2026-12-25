---
type: property
interface: ISweepFeatureData
member: MergeSmoothFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
readonly: false
---

# ISweepFeatureData.MergeSmoothFaces

Gets or sets whether to merge the smooth faces of this sweep feature that uses guide curves.

## Signature

```csharp
System.Boolean MergeSmoothFaces {get; set;}
```

## Return Value

True to merge the smooth faces, false to not (see Remarks)

## Remarks

This property corresponds to the Merge smooth faces check box on the Guide Curves group box on the Sweep PropertyManager.

Setting this property to false improves the performance of sweeps with guide curves and segments the sweep at all points where the guide curve or path is not curvature continuous.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 SP0 and later

## Examples

- [ISweepFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISweepFeatureData.html)

## See Also

- `ISweepFeatureData.GetGuideCurvesCount`
- `ISweepFeatureData.GetGuideCurvesType`
- `ISweepFeatureData.IGetGuideCurves`
- `ISweepFeatureData.IGetGuideCurvesType`
- `ISweepFeatureData.ISetGuideCurves`
- `ISweepFeatureData.GuideCurves`
