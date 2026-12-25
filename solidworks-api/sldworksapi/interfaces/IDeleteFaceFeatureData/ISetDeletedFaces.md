---
type: method
interface: IDeleteFaceFeatureData
member: ISetDeletedFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features, geometry]
---

# IDeleteFaceFeatureData.ISetDeletedFaces

Sets the faces for the DeleteFace feature.

## Signature

```csharp
System.Boolean ISetDeletedFaces(System.Int32 Count, ref Face2 Facedisp)
```

## Parameters

- `Count` (System.Int32): Number of faces
- `Facedisp` (Face2):

  - in-process, unmanaged C++: Pointer to an array of faces
  - VBA, VB.NET, C#, and C++/CLI: Not supported

  See In-process Methods for details about this type of method.

## Return Value

True if the faces are set, false if not

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `IDeleteFaceFeatureData.SetDeletedFaces`
- `IDeleteFaceFeatureData.GetDeletedFaces`
- `IDeleteFaceFeatureData.GetDeletedFacesCount`
- `IDeleteFaceFeatureData.IGetDeletedFaces`
