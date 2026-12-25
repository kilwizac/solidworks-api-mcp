---
type: method
interface: IShutOffSurfaceFeatureData
member: SetAllPatchTypes
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IShutOffSurfaceFeatureData.SetAllPatchTypes

Sets the type of patch for all loops for this shut-off surface feature.

## Signature

```csharp
void SetAllPatchTypes(System.Int32 Type)
```

## Parameters

- `Type` (System.Int32): Type of patch as defined in swShutOffSurfacePatchType_e

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IShutOffSurfaceFeatureData.LoopPatchType`
- `IShutOffSurfaceFeatureData.GetLoopCount`
- `IShutOffSurfaceFeatureData.GetLoopEdgeCount`
- `IShutOffSurfaceFeatureData.IGetLoopEdges`
- `IShutOffSurfaceFeatureData.LoopEdges`
- `IShutOffSurfaceFeatureData.Knit`
