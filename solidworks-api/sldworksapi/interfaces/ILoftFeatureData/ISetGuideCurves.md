---
type: method
interface: ILoftFeatureData
member: ISetGuideCurves
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ILoftFeatureData.ISetGuideCurves

Sets the guide curves for this loft feature.

## Signature

```csharp
void ISetGuideCurves(System.Int16 Count, ref System.Object PDisp)
```

## Parameters

- `Count` (System.Int16): Number of guide curves
- `PDisp` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of features of guide curves of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoftFeatureData.GetGuideCurvesCount`
- `ILoftFeatureData.GetGuideCurvesType`
- `ILoftFeatureData.GetGuideTangencyType`
- `ILoftFeatureData.IGetGuideCurves`
- `ILoftFeatureData.IGetGuideCurvesType`
- `ILoftFeatureData.SetGuideTangencyType`
- `ILoftFeatureData.GuideCurveInfluence`
- `ILoftFeatureData.GuideCurves`
