---
type: property
interface: IShutOffSurfaceFeatureData
member: LoopEdges
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
readonly: true
---

# IShutOffSurfaceFeatureData.LoopEdges

Gets the edges in the specified loop in this shut-off surface feature.

## Signature

```csharp
System.Object LoopEdges(System.Int32 Index) {get;}
```

## Parameters

- `Index` (System.Int32): Index of the loop

## Return Value

Array of edges

## Remarks

Use IShutOffSurfaceFeatureData::Edges or IShutOffSurfaceFeatureData::ISetEdges to set the edges for the loops.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [IShutOffSurfaceFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IShutOffSurfaceFeatureData.html)

## See Also

- `IShutOffSurfaceFeatureData.SetAllPatchTypes`
- `IShutOffSurfaceFeatureData.GetLoopCount`
- `IShutOffSurfaceFeatureData.GetLoopEdgeCount`
- `IShutOffSurfaceFeatureData.IGetEdges`
- `IShutOffSurfaceFeatureData.IGetLoopEdges`
- `IShutOffSurfaceFeatureData.Edges`
