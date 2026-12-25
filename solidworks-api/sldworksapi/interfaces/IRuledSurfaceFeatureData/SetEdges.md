---
type: method
interface: IRuledSurfaceFeatureData
member: SetEdges
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IRuledSurfaceFeatureData.SetEdges

Sets the edge to use as the base for this ruled-surface feature.

## Signature

```csharp
void SetEdges(System.Object Edges, System.Object SideFlags)
```

## Parameters

- `Edges` (System.Object): Array of edges
- `SideFlags` (System.Object): Array of flags indicating which side of each edge to create the ruled-surface feature

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IRuledSurfaceFeatureData.ISetEdges`
- `IRuledSurfaceFeatureData.GetEdges`
- `IRuledSurfaceFeatureData.GetEdgesCount`
- `IRuledSurfaceFeatureData.IGetEdges`
