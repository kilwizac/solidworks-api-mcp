---
type: method
interface: ISplitLineFeatureData
member: GetFacesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# ISplitLineFeatureData.GetFacesCount

Gets the number of faces split by this split line.

## Signature

```csharp
System.Int32 GetFacesCount()
```

## Return Value

Number of faces

## Remarks

Call this method before calling ISplitLineFeatureData::IGetFaces to determine the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `ISplitLineFeatureData.ISetFaces`
- `ISplitLineFeatureData.Faces`
