---
type: method
interface: IMoveFaceFeatureData
member: ISetFaces
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
---

# IMoveFaceFeatureData.ISetFaces

Sets the faces for this Move Face feature.

## Signature

```csharp
void ISetFaces(System.Int32 Count, ref Face2 EntIn)
```

## Parameters

- `Count` (System.Int32): Number of faces to move
- `EntIn` (Face2):

  - in-process, unmanaged C++: Pointer to an array of faces to move

  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IMoveFaceFeatureData.GetFacesCount`
- `IMoveFaceFeatureData.IGetFaces`
- `IMoveFaceFeatureData.Faces`
