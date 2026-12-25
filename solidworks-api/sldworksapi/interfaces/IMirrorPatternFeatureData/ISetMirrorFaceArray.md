---
type: method
interface: IMirrorPatternFeatureData
member: ISetMirrorFaceArray
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IMirrorPatternFeatureData.ISetMirrorFaceArray

Sets the faces to mirror.

## Signature

```csharp
void ISetMirrorFaceArray(System.Int32 FaceCount, ref System.Object ArrayDataIn)
```

## Parameters

- `FaceCount` (System.Int32): Number of faces
- `ArrayDataIn` (System.Object):

  - in-process, unmanaged C++: Pointer to an array of faces of size FaceCount

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IMirrorPatternFeatureData.GetMirrorFaceCount`
- `IMirrorPatternFeatureData.IGetMirrorFaceArray`
- `IMirrorPatternFeatureData.MirrorFaceArray`
