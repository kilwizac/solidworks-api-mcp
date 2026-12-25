---
type: method
interface: ISurfaceExtendFeatureData
member: GetPropagatingEdgesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP1
categories: [features, geometry]
---

# ISurfaceExtendFeatureData.GetPropagatingEdgesCount

Gets the propagating edges for this surface-extend feature.

## Signature

```csharp
System.Int32 GetPropagatingEdgesCount()
```

## Return Value

Number of propagating edges

## Remarks

Call this method before calling ISurfaceExtendFeatureData::IGetPropagatingEdges.

## Availability

SOLIDWORKS 2001Plus SP1, Revision Number 10.1

## See Also

- `ISurfaceExtendFeatureData.ISetPropagatingEdges`
- `ISurfaceExtendFeatureData.PropagatingEdges`
