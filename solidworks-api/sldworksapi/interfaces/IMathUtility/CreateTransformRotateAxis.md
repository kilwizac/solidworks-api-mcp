---
type: method
interface: IMathUtility
member: CreateTransformRotateAxis
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [documents]
---

# IMathUtility.CreateTransformRotateAxis

Creates a new math transform matrix that represents the rotation by an angle about a vector positioned at a point.

## Signature

```csharp
System.Object CreateTransformRotateAxis(System.Object PointObjIn, System.Object VectorObjIn, System.Double Angle)
```

## Parameters

- `PointObjIn` (System.Object): Center point of the axis of the transform
- `VectorObjIn` (System.Object): Axis vector of the transform
- `Angle` (System.Double): Angle of rotation about the X axis vector

## Return Value

Newly created math transform or null or nothing if the operation fails

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Rotate Assembly Component on Axis Using IDragOperator::Drag (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_VB.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::Drag (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_VBNET.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::Drag (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_CSharp.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::DragAsUI (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example2_VB.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::DragAsUI (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example2_VBNET.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::DragAsUI (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example2_CSharp.htm)

## See Also

- `IMathUtility.ComposeTransform`
- `IMathUtility.CreateTransform`
- `IMathUtility.ICreateTransform`
- `IMathUtility.ICreateTransformRotateAxis`
