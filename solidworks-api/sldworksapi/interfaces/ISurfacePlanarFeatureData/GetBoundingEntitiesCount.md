---
type: method
interface: ISurfacePlanarFeatureData
member: GetBoundingEntitiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features]
---

# ISurfacePlanarFeatureData.GetBoundingEntitiesCount

Gets the number of bounding entities for this planar surface feature.

## Signature

```csharp
System.Int32 GetBoundingEntitiesCount()
```

## Return Value

Number of bounding entities

## Remarks

Call this method before calling ISurfacePlanarFeatureData::IGetBoundingEntities to get the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## Examples

See the ISurfacePlanarFeatureData examples.

## See Also

- `ISurfacePlanarFeatureData.ISetBoundingEntities`
- `ISurfacePlanarFeatureData.BoundingEntities`
