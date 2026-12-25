---
type: property
interface: IShutOffSurfaceFeatureData
member: LoopPatchType
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
readonly: false
---

# IShutOffSurfaceFeatureData.LoopPatchType

Gets and sets the type of patch for the specified loop for this shut-off surface feature.

## Signature

```csharp
System.Int32 LoopPatchType(System.Int32 Index) {get; set;}
```

## Parameters

- `Index` (System.Int32): Index of the loop for which to set the type of patch

## Return Value

Type of patch as defined in swShutOffSurfacePatchType_e

## Remarks

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IShutOffSurfaceFeatureData.SetAllPatchTypes`
- `IShutOffSurfaceFeatureData.Knit`
- `IShutOffSurfaceFeatureData.GetLoopCount`
- `IShutOffSurfaceFeatureData.GetLoopEdgeCount`
- `IShutOffSurfaceFeatureData.IGetLoopEdges`
- `IShutOffSurfaceFeatureData.LoopEdges`
