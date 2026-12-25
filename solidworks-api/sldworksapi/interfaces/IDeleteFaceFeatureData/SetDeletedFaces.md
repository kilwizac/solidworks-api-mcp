---
type: method
interface: IDeleteFaceFeatureData
member: SetDeletedFaces
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features, geometry]
---

# IDeleteFaceFeatureData.SetDeletedFaces

Sets the faces for the DeleteFace feature.

## Signature

```csharp
System.Boolean SetDeletedFaces(System.Object Faces)
```

## Parameters

- `Faces` (System.Object): Array of faces

## Return Value

True if the faces are set, false if not

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SolidWork 2010 FCS, Revision Number 18.0

## See Also

- `IDeleteFaceFeatureData.GetDeletedFaces`
- `IDeleteFaceFeatureData.GetDeletedFacesCount`
- `IDeleteFaceFeatureData.IGetDeletedFaces`
- `IDeleteFaceFeatureData.ISetDeletedFaces`
