---
type: method
interface: IFillSurfaceFeatureData
member: GetPatchBoundary
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IFillSurfaceFeatureData.GetPatchBoundary

Gets the entities used to define the patch boundary for this fill-surface feature.

## Signature

```csharp
System.Object GetPatchBoundary(out System.Object EntType)
```

## Parameters

- `EntType` (System.Object):

  Array of types of entities used to define the patch boundary as defined by swSelectType_e:
  - Edges (swSelEDGES)
  - Sketches (swSelSKETCHES)

## Return Value

Array of entities used to define the patch boundary

## Remarks

IFillSurfaceFeatureData::GetCurvatureControl uses the return value as input, so call IFillSurfaceFeatureData::GetPatchBoundary before calling IFillSurfaceFeatureData::GetCurvatureControl.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Insert Fill-surface Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_CSharp.htm)
- [Insert Fill-surface Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_VBNET.htm)
- [Insert Fill-surface Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Fill-surface_Feature_Example_VB.htm)

## See Also

- `IFillSurfaceFeatureData.GetAlternateFace`
- `IFillSurfaceFeatureData.GetCurvatureControl`
- `IFillSurfaceFeatureData.GetPatchBoundaryCount`
- `IFillSurfaceFeatureData.IGetPatchBoundary`
- `IFillSurfaceFeatureData.ISetPatchBoundary`
- `IFillSurfaceFeatureData.SetCurvatureControl`
- `IFillSurfaceFeatureData.SetPatchBoundary`
- `IFillSurfaceFeatureData.ToggleAlternateFace`
- `IFillSurfaceFeatureData.TryToFormSolid`
