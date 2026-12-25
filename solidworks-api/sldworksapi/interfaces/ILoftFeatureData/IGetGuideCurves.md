---
type: method
interface: ILoftFeatureData
member: IGetGuideCurves
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features]
---

# ILoftFeatureData.IGetGuideCurves

Gets the guide curves for this loft feature.

## Signature

```csharp
System.Object IGetGuideCurves(System.Int16 Count)
```

## Parameters

- `Count` (System.Int16): Number of guide curves

## Return Value

- in-process, unmanaged C++: Pointer to an array of features of guide curves of size Count

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ILoftFeatureData::GetGuideCurvesCount to get the size of Count.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ILoftFeatureData.GetGuideCurvesType`
- `ILoftFeatureData.GetGuideTangencyType`
- `ILoftFeatureData.IGetGuideCurvesType`
- `ILoftFeatureData.ISetGuideCurves`
- `ILoftFeatureData.SetGuideTangencyType`
- `ILoftFeatureData.GuideCurveInfluence`
- `ILoftFeatureData.GuideCurves`
