---
type: method
interface: IDeleteFaceFeatureData
member: GetDeletedFacesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [features, geometry]
---

# IDeleteFaceFeatureData.GetDeletedFacesCount

Gets the number of faces in the DeleteFace feature.

## Signature

```csharp
System.Int32 GetDeletedFacesCount()
```

## Return Value

Number of faces

## Remarks

Call this method before calling IDeleteFaceFeatureData::IGetDeletedFaces to determine the size of its array.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## Examples

- [Insert and Change DeleteFace Features (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Change_DeleteFace_Feature_Example_CSharp.htm)
- [Insert and Change DeleteFace Features (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Change_DeleteFace_Feature_Example_VBNET.htm)
- [Insert and Change DeleteFace Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Change_DeleteFace_Feature_Example_VB.htm)

## See Also

- `IDeleteFaceFeatureData.GetDeletedFaces`
- `IDeleteFaceFeatureData.IGetDeletedFaces`
- `IDeleteFaceFeatureData.ISetDeletedFaces`
- `IDeleteFaceFeatureData.SetDeletedFaces`
