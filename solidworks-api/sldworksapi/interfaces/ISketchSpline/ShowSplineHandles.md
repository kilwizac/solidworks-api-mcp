---
type: property
interface: ISketchSpline
member: ShowSplineHandles
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: false
---

# ISketchSpline.ShowSplineHandles

Gets or sets whether to show the handles for this spline.

## Signature

```csharp
System.Boolean ShowSplineHandles {get; set;}
```

## Return Value

True to show spline handles, false to not

## Remarks

If setting this property to True, then use IModelDoc2::WindowRedraw after to see the spline handles.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Get and Set Spline Properties (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_and_Set_Spline_Properties_Example_VB.htm)

## See Also

- `ISketchSpline.GetSplineHandleCount`
- `ISketchSpline.GetSplineHandles`
- `ISketchSpline.IGetSplineHandles`
- `ISketchSpline.ResetAllHandles`
