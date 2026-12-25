---
type: method
interface: IProjectionCurveFeatureData
member: IGetFaceArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, geometry]
---

# IProjectionCurveFeatureData.IGetFaceArray

Gets a list of target faces for the projected curve.

## Signature

```csharp
System.Object IGetFaceArray(System.Int32 FaceCount)
```

## Parameters

- `FaceCount` (System.Int32): Number of target faces

## Return Value

- in-process, unmanaged C++: Pointer to an array of target faces of size FaceCount

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IProjectionCurveFeatureData::GetFaceArrayCount before calling this method to get the value of FaceCount.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IProjectionCurveFeatureData.ISetFaceArray`
- `IProjectionCurveFeatureData.FaceArray`
