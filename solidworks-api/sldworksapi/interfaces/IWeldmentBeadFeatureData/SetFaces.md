---
type: method
interface: IWeldmentBeadFeatureData
member: SetFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, geometry]
---

# IWeldmentBeadFeatureData.SetFaces

Sets the faces to which to apply the weld bead.

## Signature

```csharp
System.Boolean SetFaces(System.Int32 Side, System.Object FaceSet1, System.Object FaceSet2)
```

## Parameters

- `Side` (System.Int32): Side as defined in swWeldBeadSide_e
- `FaceSet1` (System.Object): First set of faces to which to apply the weld bead
- `FaceSet2` (System.Object): Second set of faces to which to apply the weld bead

## Return Value

True if the weld bead is applied to the specified faces, false if not

## Remarks

Although you must select planar faces for the face sets, fillet weld beads can follow non-planar, tangent contours when you set IWeldmentBeadFeatureData::TangentPropagation to TRUE.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## Examples

- [Change Weld Bead Faces (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Weld_Bead_Faces_Example_VB.htm)

## See Also

- `IWeldmentBeadFeatureData.ISetFaces`
- `IWeldmentBeadFeatureData.IGetFaces`
- `IWeldmentBeadFeatureData.GetFacesCount`
- `IWeldmentBeadFeatureData.GetFaces`
