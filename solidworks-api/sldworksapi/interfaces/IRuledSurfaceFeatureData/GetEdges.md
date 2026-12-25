---
type: method
interface: IRuledSurfaceFeatureData
member: GetEdges
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IRuledSurfaceFeatureData.GetEdges

Gets the edges to used as the base for this ruled-surface feature.

## Signature

```csharp
void GetEdges(out System.Object Edges, out System.Object SideFlags)
```

## Parameters

- `Edges` (System.Object): Array of edges
- `SideFlags` (System.Object): Array of flags indicating which side of each edge to create the ruled-surface feature

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IRuledSurfaceFeatureData.GetEdgesCount`
- `IRuledSurfaceFeatureData.IGetEdges`
- `IRuledSurfaceFeatureData.ISetEdges`
- `IRuledSurfaceFeatureData.SetEdges`
