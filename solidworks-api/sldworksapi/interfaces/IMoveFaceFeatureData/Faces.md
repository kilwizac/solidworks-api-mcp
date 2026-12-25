---
type: property
interface: IMoveFaceFeatureData
member: Faces
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
readonly: false
---

# IMoveFaceFeatureData.Faces

Gets or sets the faces for the Move Face feature.

## Signature

```csharp
System.Object Faces {get; set;}
```

## Return Value

Array of faces to move

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Change Faces of Move Face Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Change_Faces_of_Move_Face_Feature_Example_VB.htm)

## See Also

- `IMoveFaceFeatureData.GetFacesCount`
- `IMoveFaceFeatureData.IGetFaces`
- `IMoveFaceFeatureData.ISetFaces`
