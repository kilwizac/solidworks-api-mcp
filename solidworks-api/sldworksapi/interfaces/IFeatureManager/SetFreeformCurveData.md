---
type: method
interface: IFeatureManager
member: SetFreeformCurveData
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
---

# IFeatureManager.SetFreeformCurveData

Adds a curve to the pre-selected face for a Freeform feature.

## Signature

```csharp
void SetFreeformCurveData(System.Int16 Direction, System.Double CurveParameter, System.Double Tangent0X, System.Double Tangent0Y, System.Double Tangent0Z, System.Double Tangent1X, System.Double Tangent1Y, System.Double Tangent1Z)
```

## Parameters

- `Direction` (System.Int16): Direction of the curve; valid values are either 0 or 1
- `CurveParameter` (System.Double): Where on the face to add the curve; valid values are between 0 and 1
- `Tangent0X` (System.Double): Tangent vector at one end of curve
- `Tangent0Y` (System.Double): Tangent vector at one end of curve
- `Tangent0Z` (System.Double): Tangent vector at one end of curve
- `Tangent1X` (System.Double): Tangent vector at other end of curve
- `Tangent1Y` (System.Double): Tangent vector at other end of curve
- `Tangent1Z` (System.Double): Tangent vector at other end of curve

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
