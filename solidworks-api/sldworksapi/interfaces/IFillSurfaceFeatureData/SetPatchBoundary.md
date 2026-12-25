---
type: method
interface: IFillSurfaceFeatureData
member: SetPatchBoundary
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IFillSurfaceFeatureData.SetPatchBoundary

Sets the patch boundary for this fill-surface feature.

## Signature

```csharp
System.Boolean SetPatchBoundary(System.Object PatchVar)
```

## Parameters

- `PatchVar` (System.Object):

  Array of entities to use as the patch boundary of size count; valid entities are:
  - Edges
  - Sketches

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IFillSurfaceFeatureData.GetAlternateFace`
- `IFillSurfaceFeatureData.GetCurvatureControl`
- `IFillSurfaceFeatureData.GetPatchBoundary`
- `IFillSurfaceFeatureData.GetPatchBoundaryCount`
- `IFillSurfaceFeatureData.IGetPatchBoundary`
- `IFillSurfaceFeatureData.ToggleAlternateFace`
- `IFillSurfaceFeatureData.TryToFormSolid`
