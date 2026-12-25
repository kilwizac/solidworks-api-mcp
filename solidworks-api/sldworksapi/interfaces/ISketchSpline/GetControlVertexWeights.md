---
type: method
interface: ISketchSpline
member: GetControlVertexWeights
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [geometry, sketches]
---

# ISketchSpline.GetControlVertexWeights

Gets the weights of the control vetexes of this rational spline.

## Signature

```csharp
System.Object GetControlVertexWeights()
```

## Return Value

Array of control vertex weights

## Remarks

This method:
- is valid only if ISketchSpline::IsRationalCurve is true.
- returns an empty array if the spline is non-rational.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

- [Edit Spline (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Edit_Spline_Example_VB.htm)

## See Also

- `ISketchSpline.SetControlVertexWeights`
