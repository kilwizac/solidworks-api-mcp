---
type: method
interface: ISimpleFilletFeatureData2
member: SetFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
---

# ISimpleFilletFeatureData2.SetFaces

Sets the faces on which to create a simple fillet.

## Signature

```csharp
void SetFaces(System.Int32 WhichFaceList, System.Object FaceList)
```

## Parameters

- `WhichFaceList` (System.Int32): Face as defined in swSimpleFilletWhichFaces_e
- `FaceList` (System.Object): Array of faces of size Count

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISimpleFilletFeatureData2.GetFaceCount`
- `ISimpleFilletFeatureData2.GetFaces`
- `ISimpleFilletFeatureData2.IGetFaces`
- `ISimpleFilletFeatureData2.ISetFaces`
