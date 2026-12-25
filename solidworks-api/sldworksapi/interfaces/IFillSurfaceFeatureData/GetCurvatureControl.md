---
type: method
interface: IFillSurfaceFeatureData
member: GetCurvatureControl
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features]
---

# IFillSurfaceFeatureData.GetCurvatureControl

Gets the contact type for the input boundary.

## Signature

```csharp
System.Int32 GetCurvatureControl(System.Object EntityIn)
```

## Parameters

- `EntityIn` (System.Object): Edge or sketch boundary returned from IFillSurfaceFeatureData::GetPatchBoundary

## Return Value

Control type as defined in swContactType_e

## Remarks

Sketch boundaries always return a control type of swContact.

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IFillSurfaceFeatureData.GetAlternateFace`
- `IFillSurfaceFeatureData.GetPatchBoundaryCount`
- `IFillSurfaceFeatureData.IGetPatchBoundary`
- `IFillSurfaceFeatureData.ISetPatchBoundary`
- `IFillSurfaceFeatureData.SetCurvatureControl`
- `IFillSurfaceFeatureData.SetPatchBoundary`
- `IFillSurfaceFeatureData.ToggleAlternateFace`
