---
type: method
interface: IWeldmentBeadFeatureData
member: IGetFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, geometry]
---

# IWeldmentBeadFeatureData.IGetFaces

Gets the sets of faces whose edges intersection defines the edges to which the weld bead is applied.

## Signature

```csharp
void IGetFaces(System.Int32 Side, System.Int32 Count1, out Face2 FaceSet1, System.Int32 Count2, out Face2 FaceSet2)
```

## Parameters

- `Side` (System.Int32): Side as defined in swWeldBeadSide_e
- `Count1` (System.Int32): Number of faces in first set of faces
- `FaceSet1` (Face2):

  - in-process, unmanaged C++: Pointer to an array of the first set of faces

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.
- `Count2` (System.Int32): Number of faces in second set of faces
- `FaceSet2` (Face2):

  - in-process, unmanaged C++: Pointer to an array of the second set of faces

  - VBA, VB.NET, C#, and C++/CLI: Not supported

## Remarks

Before calling this method, call IWeldmentBeadFeatureData::GetFacesCount.

After using this method, use IWeldmentBeadFeatureData::IGetVirtualEdges to get the new intersections. Then use IWeldmentBeadFeatureData::ISetVirtualEdges to specify the edges to which you want the weld bead applied. By default, WeldmentBeadFeatureData::SetFaces creates the bead on all virtual edges. IWeldmentBeadFeatureData::ISetVirtualEdges lets you exclude any of these edges.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWeldmentBeadFeatureData.GetFaces`
- `IWeldmentBeadFeatureData.GetVirtualEdges`
- `IWeldmentBeadFeatureData.GetVirtualEdgesCount`
- `IWeldmentBeadFeatureData.SetFaces`
- `IWeldmentBeadFeatureData.SetVirtualEdges`
