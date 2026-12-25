---
type: method
interface: ISurfaceOffsetFeatureData
member: GetFacesCount
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP1
categories: [features, geometry]
---

# ISurfaceOffsetFeatureData.GetFacesCount

Obsolete. Superseded by ISurfaceOffsetFeatureData::GetEntitiesCount.

## Signature

```csharp
System.Int32 GetFacesCount()
```

## Return Value

Number of offset faces

## Remarks

Call this method before calling ISurfaceOffsetFeatureData::IGetFaces.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfaceOffsetFeatureData.ISetFaces`
- `ISurfaceOffsetFeatureData.Faces`
