---
type: method
interface: IFillSurfaceFeatureData
member: ToggleAlternateFace
returns: Face2
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IFillSurfaceFeatureData.ToggleAlternateFace

Switches the boundary face of the curvature control of the patch.

## Signature

```csharp
Face2 ToggleAlternateFace()
```

## Return Value

Pointer to the new boundary face, IFace2 object

## Remarks

This method is valid only when the contact type is tangent and edges are used to define the patch boundary. Use IFillSurfaceFeatureData::GetCurvatureControl to determine the contact type.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IFillSurfaceFeatureData.GetAlternateFace`
- `IFillSurfaceFeatureData.GetCurvatureControl`
- `IFillSurfaceFeatureData.GetPatchBoundary`
- `IFillSurfaceFeatureData.GetPatchBoundaryCount`
- `IFillSurfaceFeatureData.IGetPatchBoundary`
- `IFillSurfaceFeatureData.ISetPatchBoundary`
- `IFillSurfaceFeatureData.SetCurvatureControl`
- `IFillSurfaceFeatureData.SetPatchBoundary`
