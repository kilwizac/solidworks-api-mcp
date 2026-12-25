---
type: method
interface: IShutOffSurfaceFeatureData
member: GetEdgeCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IShutOffSurfaceFeatureData.GetEdgeCount

Gets the number of edges that form a closed loop.

## Signature

```csharp
System.Int32 GetEdgeCount()
```

## Return Value

Number of edges

## Remarks

Call this method before calling IShutOffSurfaceFeatureData::IGetEdges to get the size of the array for that method.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [IShutOffSurfaceFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IShutOffSurfaceFeatureData.html)

## See Also

- `IShutOffSurfaceFeatureData.ISetEdges`
- `IShutOffSurfaceFeatureData.Edges`
- `IShutOffSurfaceFeatureData.GetLoopEdgeCount`
- `IShutOffSurfaceFeatureData.IGetLoopEdges`
- `IShutOffSurfaceFeatureData.LoopEdges`
