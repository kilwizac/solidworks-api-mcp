---
type: method
interface: IRuledSurfaceFeatureData
member: GetEdgesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IRuledSurfaceFeatureData.GetEdgesCount

Gets the number of edges to use as a base for this ruled-surface feature.

## Signature

```csharp
System.Int32 GetEdgesCount()
```

## Return Value

Number of edges

## Remarks

Call this method before calling IRuledSurfaceFeatureData::IGetEdges to get the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IRuledSurfaceFeatureData.GetEdges`
- `IRuledSurfaceFeatureData.ISetEdges`
- `IRuledSurfaceFeatureData.SetEdges`
