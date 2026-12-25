---
type: method
interface: IDragOperator
member: DragAsUI
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [assemblies]
---

# IDragOperator.DragAsUI

Sets the transform matrix for this drag operation.

## Signature

```csharp
System.Boolean DragAsUI(MathTransform PXform)
```

## Parameters

- `PXform` (MathTransform): Pointer to IMathTransform that specifies the desired motion for this step

## Return Value

True if the move was successful, false if not (see Remarks)

## Remarks

This method returns false if the drag cannot be performed. This typically occurs because of a collision.

This method does not set IDragOperator::DragCorrected.

This method is not as precise as the IDragOperator::Drag or IDragOperator::IDrag method. IDragOperator::DragAsUI is more like an interactive drag operation performed in the SOLIDWORKS 2001Plus software. This method may give better graphics performance than IDragOperator::Drag.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Rotate Assembly Component on Axis Using IDragOperator::DragAsUI (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example2_VB.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::DragAsUI (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example2_VBNET.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::DragAsUI (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example2_CSharp.htm)

## See Also

- `IDragOperator.CollisionDetection`
- `IDragOperator.DynamicClearanceEnabled`
