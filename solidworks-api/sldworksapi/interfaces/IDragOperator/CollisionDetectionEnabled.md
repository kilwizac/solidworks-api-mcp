---
type: property
interface: IDragOperator
member: CollisionDetectionEnabled
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
readonly: false
---

# IDragOperator.CollisionDetectionEnabled

Gets or sets the collision detection setting.

## Signature

```csharp
System.Boolean CollisionDetectionEnabled {get; set;}
```

## Return Value

True if collision detection is enabled, false if it is disabled

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Rotate Assembly Component on Axis Using IDragOperator::Drag (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_VB.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::Drag (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_VBNET.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::Drag (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_CSharp.htm)

## See Also

- `IDragOperator.CollisionDetection`
- `IDragOperator.Drag`
- `IDragOperator.DragAsUI`
- `IDragOperator.DynamicClearanceEnabled`
- `IDragOperator.ICollisionDetection`
