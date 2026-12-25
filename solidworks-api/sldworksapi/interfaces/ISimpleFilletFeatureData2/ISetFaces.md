---
type: method
interface: ISimpleFilletFeatureData2
member: ISetFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features, geometry]
---

# ISimpleFilletFeatureData2.ISetFaces

Sets the faces on which to create a simple radius fillet.

## Signature

```csharp
void ISetFaces(System.Int32 WhichFaceList, System.Int32 Count, ref Face2 FaceList)
```

## Parameters

- `WhichFaceList` (System.Int32): Face as defined in swSimpleFilletWhichFaces_e
- `Count` (System.Int32): Number of faces
- `FaceList` (Face2):

  - in-process, unmanaged C++: Pointer to an array of faces of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## See Also

- `ISimpleFilletFeatureData2.GetFaceCount`
- `ISimpleFilletFeatureData2.IGetFaces`
- `ISimpleFilletFeatureData2.SetFaces`
