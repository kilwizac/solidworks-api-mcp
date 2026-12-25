---
type: method
interface: IShutOffSurfaceFeatureData
member: GetLoopEdgeCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IShutOffSurfaceFeatureData.GetLoopEdgeCount

Gets the number of edges in the specified loop.

## Signature

```csharp
System.Int32 GetLoopEdgeCount(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Number indicating the loop for which to get the number of edges

## Return Value

Number of edges in the loop specified by index

## Remarks

Call this method before calling IShutOffSurfaceFeatureData::IGetLoopsEdges to get the size of the array for that method.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [IShutOffSurfaceFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IShutOffSurfaceFeatureData.html)

## See Also

- `IShutOffSurfaceFeatureData.GetLoopCount`
- `IShutOffSurfaceFeatureData.IGetEdges`
- `IShutOffSurfaceFeatureData.IGetLoopEdges`
- `IShutOffSurfaceFeatureData.ISetEdges`
- `IShutOffSurfaceFeatureData.Edges`
- `IShutOffSurfaceFeatureData.LoopEdges`
- `IShutOffSurfaceFeatureData.LoopPatchType`
- `IShutOffSurfaceFeatureData.SetAllPatchTypes`
