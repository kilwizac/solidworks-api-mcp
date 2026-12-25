---
type: method
interface: IMoveFaceFeatureData
member: GetFacesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features, geometry]
---

# IMoveFaceFeatureData.GetFacesCount

Gets the number of faces for this Move Face feature.

## Signature

```csharp
System.Int32 GetFacesCount()
```

## Return Value

Number of faces

## Remarks

Call this method before calling IMoveFaceFeatureData::IGetFaces to dimension that method's array.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IMoveFaceFeatureData.ISetFaces`
- `IMoveFaceFeatureData.Faces`
