---
type: method
interface: ISketchSpline
member: SetControlVertexWeights
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [geometry, sketches]
---

# ISketchSpline.SetControlVertexWeights

Sets the weights of the control vetexes of this rational spline.

## Signature

```csharp
System.Boolean SetControlVertexWeights(System.Object ControlWeightValues)
```

## Parameters

- `ControlWeightValues` (System.Object): Array of control vertex weights

## Return Value

True if weights successfully set, false if not

## Remarks

This method:
- is valid only if ISketchSpline::IsRationalCurve is true.
- returns false if the number of weights in ControlWeightValues is not equal to the number of control vertexes of the spline.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## See Also

- `ISketchSpline.GetControlVertexWeights`
