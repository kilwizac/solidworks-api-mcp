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

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

See IShutOffSurfaceFeatureData examples.

## See Also

- `IShutOffSurfaceFeatureData.ISetEdges`
- `IShutOffSurfaceFeatureData.Edges`
- `IShutOffSurfaceFeatureData.GetLoopEdgeCount`
- `IShutOffSurfaceFeatureData.IGetLoopEdges`
- `IShutOffSurfaceFeatureData.LoopEdges`
