---
type: method
interface: IWeldmentBeadFeatureData
member: GetFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, geometry]
---

# IWeldmentBeadFeatureData.GetFaces

Gets the sets of faces whose edges intersection defines the edges to which the weld bead is applied.

## Signature

```csharp
void GetFaces(System.Int32 Side, out System.Object FaceSet1, out System.Object FaceSet2)
```

## Parameters

- `Side` (System.Int32): Side as defined in swWeldBeadSide_e
- `FaceSet1` (System.Object): First set of faces
- `FaceSet2` (System.Object): Second set of faces

## Remarks

After using this method, use IWeldmentBeadFeatureData::GetVirtualEdges to get the new intersections. Then use IWeldmentBeadFeatureData::SetVirtualEdges to specify the edges to which you want the weld bead applied. By default, IWeldmentBeadFeatureData::SetFaces creates the bead on all virtual edges. IWeldmentBeadFeatureData::SetVirtualEdges lets
you exclude any of these edges.

## Availability

SOLIDWORKS 2006 SP0 and later

## Examples

- [IWeldmentBeadFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IWeldmentBeadFeatureData.html)

## See Also

- `IWeldmentBeadFeatureData.IGetFaces`
- `IWeldmentBeadFeatureData.GetFacesCount`
- `IWeldmentBeadFeatureData.SetFaces`
- `IWeldmentBeadFeatureData.ISetFaces`
