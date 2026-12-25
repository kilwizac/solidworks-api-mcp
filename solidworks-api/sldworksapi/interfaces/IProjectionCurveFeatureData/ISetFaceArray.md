---
type: method
interface: IProjectionCurveFeatureData
member: ISetFaceArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [features, geometry]
---

# IProjectionCurveFeatureData.ISetFaceArray

Sets the target faces for the projected curve.

## Signature

```csharp
void ISetFaceArray(System.Int32 FaceCount, ref System.Object ArrayDataIn)
```

## Parameters

- `FaceCount` (System.Int32): Number of target faces
- `ArrayDataIn` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of target faces of size FaceCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IProjectionCurveFeatureData.GetFaceArrayCount`
- `IProjectionCurveFeatureData.IGetFaceArray`
- `IProjectionCurveFeatureData.FaceArray`
