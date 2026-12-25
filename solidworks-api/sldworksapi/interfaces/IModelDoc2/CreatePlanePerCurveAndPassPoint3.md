---
type: method
interface: IModelDoc2
member: CreatePlanePerCurveAndPassPoint3
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.CreatePlanePerCurveAndPassPoint3

Obsolete. Superseded by IFeatureManager::InsertRefPlane.

## Signature

```csharp
System.Object CreatePlanePerCurveAndPassPoint3(System.Boolean OrigAtCurve, System.Boolean AutoSize)
```

## Parameters

- `OrigAtCurve` (System.Boolean): True if you want the origin to be on the curve, false if not
- `AutoSize` (System.Boolean): True to automatically size the plane, false to not

## Return Value

Newly created reference plane

## Remarks

This method uses the current document setting for displaying the reference plane. If display of reference planes is disabled, then you do not see the reference plane on the screen. If display of reference planes is enabled, then you see it. IModelDocExtension::GetUserPreferenceToggle swDisplayPlanes and IModelDocExtension::SetUserPreferenceToggle swDisplayPlanes get or set this display preference.

This method does not select the reference plane after it is created. Objects that are selected before running this method are still selected when the method completes, not the newly created reference plane.

This method returns an IRefPlane object. This object can then be used for subsequent operations on the reference plane feature. Having a IRefPlane object may not be useful, except that it is a feature, which is an entity, so methods available on those objects are available. For an OLE user, those functions are directly accessible; for a COM user, those functions are available via QueryInterface. For example, to select the reference plane, use IEntity::Select4.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Plane Using Curve and Point (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Plane_using_Curve_and_Point_Example_VB.htm)

## See Also

- `IModelDoc2.CreatePlaneAtAngle3`
- `IModelDoc2.CreatePlaneAtOffset3`
- `IModelDoc2.CreatePlaneAtSurface3`
- `IModelDoc2.CreatePlaneFixed2`
- `IModelDoc2.CreatePlaneThru3Points3`
- `IModelDoc2.CreatePlaneThruLineAndPt`
- `IModelDoc2.CreatePlaneThruPtParallelToPlane`
- `IModelDoc2.ICreatePlaneAtAngle3`
- `IModelDoc2.ICreatePlaneAtOffset3`
- `IModelDoc2.ICreatePlaneAtSurface3`
- `IModelDoc2.ICreatePlaneFixed2`
- `IModelDoc2.ICreatePlanePerCurveAndPassPoint3`
- `IModelDoc2.ICreatePlaneThru3Points3`
- `IModelDoc2.ICreatePlaneThruLineAndPt`
- `IModelDoc2.ICreatePlaneThruPtParallelToPlane`
- `IModelDoc2.GetVisibilityOfConstructPlanes`
- `IModelDoc2.ViewDispRefplanes`
