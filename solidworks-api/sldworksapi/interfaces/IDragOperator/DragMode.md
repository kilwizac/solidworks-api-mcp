---
type: property
interface: IDragOperator
member: DragMode
returns: System.Int16
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
readonly: false
---

# IDragOperator.DragMode

Gets or sets the drag mode for this drag operation.

## Signature

```csharp
System.Int16 DragMode {get; set;}
```

## Return Value

- 0 = Maximum move (move geometries rigidly, if possible)
- 1 = Minimum move (move the smallest number of geometries)
- 2 = Relaxation (solve geometries using relaxation)
- 3 = No propagation (move geometries with minimal transform propagation)

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Rotate Assembly Component on Axis Using IDragOperator::Drag (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_VB.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::Drag (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_VBNET.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::Drag (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_CSharp.htm)
