---
type: method
interface: IRuledSurfaceFeatureData
member: ISetEdges
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IRuledSurfaceFeatureData.ISetEdges

Sets the edge to use as the base for this ruled-surface feature.

## Signature

```csharp
void ISetEdges(System.Int32 Count, ref System.Object Entities, ref System.Int32 SideFlags)
```

## Parameters

- `Count` (System.Int32): Number of edges
- `Entities` (System.Object): Array of edges
- `SideFlags` (System.Int32):

  - in-process, unmanaged C++: Pointer to an array of flags indicating which side of each edge to create the ruled-surface feature

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IRuledSurfaceFeatureData.SetEdges`
- `IRuledSurfaceFeatureData.GetEdges`
- `IRuledSurfaceFeatureData.GetEdgesCount`
- `IRuledSurfaceFeatureData.IGetEdges`
