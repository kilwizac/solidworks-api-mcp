---
type: method
interface: ISweepFeatureData
member: ISetGuideCurves
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [features]
---

# ISweepFeatureData.ISetGuideCurves

Obsolete. Sets the guide curves for this sweep feature.

## Signature

```csharp
void ISetGuideCurves(System.Int16 Count, ref System.Object PDisp)
```

## Parameters

- `Count` (System.Int16): Number of guide curves
- `PDisp` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of the features of the guide curves of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISweepFeatureData.GetGuideCurvesCount`
- `ISweepFeatureData.GetGuideCurvesType`
- `ISweepFeatureData.IGetGuideCurves`
- `ISweepFeatureData.IGetGuideCurvesType`
- `ISweepFeatureData.GuideCurves`
- `ISweepFeatureData.MergeSmoothFaces`
