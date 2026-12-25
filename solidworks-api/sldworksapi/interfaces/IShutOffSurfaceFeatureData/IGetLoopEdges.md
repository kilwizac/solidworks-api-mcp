---
type: method
interface: IShutOffSurfaceFeatureData
member: IGetLoopEdges
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IShutOffSurfaceFeatureData.IGetLoopEdges

Gets the edges in the specified loop.

## Signature

```csharp
Edge IGetLoopEdges(System.Int32 Index, System.Int32 Count)
```

## Parameters

- `Index` (System.Int32): Index of the loop
- `Count` (System.Int32): Number of edges in the loop specified by index

## Return Value

- in-process, unmanaged C++: Pointer to an array of edges

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IShutOffSurfaceFeatureData::GetLoopEdgeCount before calling this method to get the value of Count.

Use IShutOffSurfaceFeatureData::Edges or IShutOffSurfaceFeatureData::ISetEdges to set the edges for the loops.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IShutOffSurfaceFeatureData.GetEdgeCount`
- `IShutOffSurfaceFeatureData.GetLoopCount`
- `IShutOffSurfaceFeatureData.LoopEdges`
- `IShutOffSurfaceFeatureData.IGetEdges`
- `IShutOffSurfaceFeatureData.LoopPatchType`
- `IShutOffSurfaceFeatureData.SetAllPatchTypes`
