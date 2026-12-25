---
type: method
interface: IWeldmentBeadFeatureData
member: ISetFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, geometry]
---

# IWeldmentBeadFeatureData.ISetFaces

Sets the faces to which to apply the weld bead.

## Signature

```csharp
System.Boolean ISetFaces(System.Int32 Side, System.Int32 Count1, ref Face2 FaceSet1, System.Int32 Count2, ref Face2 FaceSet2)
```

## Parameters

- `Side` (System.Int32): Side as defined in swWeldBeadSide_e
- `Count1` (System.Int32): Number of faces in the first set of faces
- `FaceSet1` (Face2):

  - in-process, unmanaged C++: Pointer to an array of the first set of faces

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `Count2` (System.Int32): Number of faces in the second set of faces
- `FaceSet2` (Face2):

  - in-process, unmanaged C++: Pointer to an array of the second set of faces

  - VBA, VB.NET, C#, and C++/CLI: Not supported

## Return Value

True if the weld bead is applied to the specified faces, false if not

## Remarks

Although you must select planar faces for the face sets, fillet weld beads can follow non-planar, tangent contours when you set IWeldmentBeadFeatureData::TangentPropagation to TRUE.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWeldmentBeadFeatureData.SetFaces`
- `IWeldmentBeadFeatureData.IGetFaces`
- `IWeldmentBeadFeatureData.GetFacesCount`
- `IWeldmentBeadFeatureData.GetFaces`
