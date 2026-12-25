---
type: method
interface: IFeatureManager
member: SetFreeformPointData
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
---

# IFeatureManager.SetFreeformPointData

Adds a point to a curve for a Freeform feature.

## Signature

```csharp
void SetFreeformPointData(System.Int16 Direction, System.Double CurveParameter, System.Double ParameterOnCurve, System.Double XOffset, System.Double YOffset, System.Double ZOffset)
```

## Parameters

- `Direction` (System.Int16): Direction of the curve; valid values are either 0 or 1
- `CurveParameter` (System.Double): Curve where to add the point
- `ParameterOnCurve` (System.Double): Where on the curve to add the point
- `XOffset` (System.Double):

  Value by which to offset x (this value is typically 0, which indicates that the point
  was not modified)
- `YOffset` (System.Double):

  Value by which to offset y (this value is typically 0, which indicates that the point
  was not modified)
- `ZOffset` (System.Double):

  Value by which to offset z (this value is typically 0, which indicates that the point
  was not modified)

## Remarks

The SOLIDWORKS API Freeform-related methods are intended to journal the actions performed by an interactive user while creating the feature. Because user interaction is required to create a Freeform feature, fully automating the creation of it is not possible using the SOLIDWORKS API.

The typical steps performed by an interactive user to create a Freeform feature are:
1. Select the face to form.
2. Add curves on the selected face. Corresponds to IFeatureManager::SetFreeformCurveData.
3. Add points on the curves. Corresponds to IFeatureManager::SetFreeformPointData.
4. Specify boundary continuity. Corresponds to IFeatureManager::SetFreeformBoundaryContinuity.
   Interactively pull or push the points to change the shape of the selected face.
5. Insert the Freeform feature. Corresponds to this method, IFeatureManager::InsertFreeform2.

Record a macro while interactively creating a Freeform feature, then examine the macro to see the order in which the Freeform-related methods are recorded.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
