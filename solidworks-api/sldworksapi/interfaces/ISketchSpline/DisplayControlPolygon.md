---
type: property
interface: ISketchSpline
member: DisplayControlPolygon
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISketchSpline.DisplayControlPolygon

Gets or sets whether to add a control polygon to this spline.

## Signature

```csharp
System.Boolean DisplayControlPolygon {get; set;}
```

## Return Value

True to add a control polygon, false to not

## Remarks

To add a control polygon, set ISldWorks::SetUserPreferenceToggle swSketchShowSplineControlPolygon to True.

If the spline is not smooth after dragging a node of the control polygon, use ISketchSpline::RelaxSpline to smoothen its shape.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get and Set Spline Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Spline_Properties_Example_VB.htm)
