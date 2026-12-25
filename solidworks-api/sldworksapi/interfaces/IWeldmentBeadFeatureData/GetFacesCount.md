---
type: method
interface: IWeldmentBeadFeatureData
member: GetFacesCount
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [features, geometry]
---

# IWeldmentBeadFeatureData.GetFacesCount

Gets the number of faces in each sets of faces whose intersection defines the edges to which this weld bead is applied.

## Signature

```csharp
void GetFacesCount(System.Int32 Side, out System.Int32 FaceSet1Count, out System.Int32 FaceSet2Count)
```

## Parameters

- `Side` (System.Int32): Side as defined in swWeldBeadSide_e
- `FaceSet1Count` (System.Int32): Number of faces in first set of faces
- `FaceSet2Count` (System.Int32): Number of faces in second set of faces

## Remarks

Call this method before calling IWeldmentBeadFeatureData::IGetFaces.

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `IWeldmentBeadFeatureData.GetFaces`
- `IWeldmentBeadFeatureData.ISetFaces`
- `IWeldmentBeadFeatureData.SetFaces`
