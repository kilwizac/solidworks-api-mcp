---
type: property
interface: IDragOperator
member: TransformType
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
readonly: false
---

# IDragOperator.TransformType

Gets or sets the type of transformation.

## Signature

```csharp
System.Int16 TransformType {get; set;}
```

## Return Value

| Translation | 0 | Transform is translation only |
|---|---|---|
| Axial Rotation | 1 | Transform is rotation only |
| General | 2 | Transform can be translation or rotation or both |

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Rotate Assembly Component on Axis Using IDragOperator::Drag (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_VB.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::Drag (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_VBNET.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::Drag (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_CSharp.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::DragAsUI (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example2_VB.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::DragAsUI (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example2_VBNET.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::DragAsUI (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example2_CSharp.htm)

## See Also

- `IDragOperator.UseAbsoluteTransform`
