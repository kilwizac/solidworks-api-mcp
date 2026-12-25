---
type: method
interface: IShutOffSurfaceFeatureData
member: FlipFaceTangentTo
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IShutOffSurfaceFeatureData.FlipFaceTangentTo

Indicates to create the patch on the opposite tangent face.

## Signature

```csharp
void FlipFaceTangentTo(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index of the loop to use to create the patch

## Remarks

This method is only available when the type of patch is set to swPatchTypeTangent. See IShutOffSurfaceFeatureData::LoopPatchType and IShutOffSurfaceFeatureData::SetAllPatchTypes.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [IShutOffSurfaceFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IShutOffSurfaceFeatureData.html)

## See Also

- `IShutOffSurfaceFeatureData.GetFaceTangentTo`
