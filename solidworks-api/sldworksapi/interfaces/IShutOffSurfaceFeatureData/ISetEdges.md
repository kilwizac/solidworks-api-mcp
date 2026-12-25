---
type: method
interface: IShutOffSurfaceFeatureData
member: ISetEdges
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IShutOffSurfaceFeatureData.ISetEdges

Sets the edges to use to form closed loops for patches.

## Signature

```csharp
void ISetEdges(System.Int32 Count, ref Edge EdgeArr)
```

## Parameters

- `Count` (System.Int32): Number of edges
- `EdgeArr` (Edge):

  - in-process, unmanaged C++: Pointer to an array of edges

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IShutOffSurfaceFeatureData.GetEdgeCount`
- `IShutOffSurfaceFeatureData.GetLoopEdgeCount`
- `IShutOffSurfaceFeatureData.IGetEdges`
- `IShutOffSurfaceFeatureData.IGetLoopEdges`
- `IShutOffSurfaceFeatureData.Edges`
- `IShutOffSurfaceFeatureData.LoopEdges`
