---
type: method
interface: IMoveFaceFeatureData
member: IGetFaces
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
---

# IMoveFaceFeatureData.IGetFaces

Gets the faces for this Move Face feature.

## Signature

```csharp
Face2 IGetFaces(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of faces to move

## Return Value

- in-process, unmanaged C++: Pointer to an array of faces to move

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IMoveFaceFeatureData::GetFacesCount before calling this method to dimension the array.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IMoveFaceFeatureData.ISetFaces`
- `IMoveFaceFeatureData.Faces`
