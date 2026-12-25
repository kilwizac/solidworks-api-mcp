---
type: method
interface: IProjectionCurveFeatureData
member: GetFaceArrayCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, geometry]
---

# IProjectionCurveFeatureData.GetFaceArrayCount

Gets the number of target faces for this projected curve.

## Signature

```csharp
System.Int32 GetFaceArrayCount()
```

## Return Value

Number of faces for this projected curve

## Remarks

Call this method before calling IProjectionCurveFeatureData::IGetFaceArray.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IProjectionCurveFeatureData.ISetFaceArray`
- `IProjectionCurveFeatureData.FaceArray`
