---
type: method
interface: IShutOffSurfaceFeatureData
member: GetFaceTangentTo
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IShutOffSurfaceFeatureData.GetFaceTangentTo

Gets the tangent face for the specified loop where to create the patch.

## Signature

```csharp
Face2 GetFaceTangentTo(System.Int32 Index)
```

## Parameters

- `Index` (System.Int32): Index for the loop where to create the patch

## Return Value

Tangent face

## Remarks

This method is only available when the type of patch is set to swPatchTypeTangent. See IShutOffSurfaceFeatureData::LoopPatchType and IShutOffSurfaceFeatureData::SetAllPatchTypes.

See Accessing Selections that Define Features for additional details.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IShutOffSurfaceFeatureData.FlipFaceTangentTo`
