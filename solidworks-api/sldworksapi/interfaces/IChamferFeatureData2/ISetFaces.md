---
type: method
interface: IChamferFeatureData2
member: ISetFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
---

# IChamferFeatureData2.ISetFaces

Gets the faces to which a chamfer is applied.

## Signature

```csharp
void ISetFaces(System.Int32 Count, ref Face2 FaceList)
```

## Parameters

- `Count` (System.Int32): Number of faces
- `FaceList` (Face2):

  - in-process, unmanaged C++: Pointer to an array of faces of size Count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IChamferFeatureData2.IGetFaces`
- `IChamferFeatureData2.Faces`
