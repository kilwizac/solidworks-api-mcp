---
type: method
interface: IShutOffSurfaceFeatureData
member: IGetEdges
returns: Edge
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IShutOffSurfaceFeatureData.IGetEdges

Gets the edges that form closed loops to use for the patches.

## Signature

```csharp
Edge IGetEdges(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of edges that form loops

## Return Value

- in-process, unmanaged C++: Pointer to an array of edges

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call IShutOffSurfaceFeatureData::GetLoopCount before calling this method to get the value for Count.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IShutOffSurfaceFeatureData.GetLoopEdgeCount`
- `IShutOffSurfaceFeatureData.IGetLoopEdges`
- `IShutOffSurfaceFeatureData.ISetEdges`
- `IShutOffSurfaceFeatureData.Edges`
- `IShutOffSurfaceFeatureData.LoopEdges`
