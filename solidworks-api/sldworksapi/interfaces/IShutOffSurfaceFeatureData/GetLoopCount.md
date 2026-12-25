---
type: method
interface: IShutOffSurfaceFeatureData
member: GetLoopCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IShutOffSurfaceFeatureData.GetLoopCount

Gets the number of closed loops for all of the patches.

## Signature

```csharp
System.Int32 GetLoopCount()
```

## Return Value

Number of loops for the patches

## Remarks

Call this method before calling IShutOffSurfaceFeatureData::IGetEdges to get the size of the array for that method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

See IShutOffSurfaceFeatureData examples.

## See Also

- `IShutOffSurfaceFeatureData.GetLoopEdgeCount`
- `IShutOffSurfaceFeatureData.IGetLoopEdges`
- `IShutOffSurfaceFeatureData.LoopEdges`
- `IShutOffSurfaceFeatureData.LoopPatchType`
- `IShutOffSurfaceFeatureData.SetAllPatchTypes`
