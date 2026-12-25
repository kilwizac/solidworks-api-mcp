---
type: method
interface: IDragOperator
member: AddComponent
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IDragOperator.AddComponent

Adds a component to the list of components to drag.

## Signature

```csharp
System.Boolean AddComponent(System.Object PDisp, System.Boolean AppendFlag)
```

## Parameters

- `PDisp` (System.Object): Component to add to the list
- `AppendFlag` (System.Boolean): True to append the component to the list, false to clear the list before adding the component

## Return Value

True if successful, false for failure; fixed components always return false (see Remarks)

## Remarks

Components that are constrained via mates are not considered fixed.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Rotate Assembly Component on Axis Using IDragOperator::DragAsUI (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example2_VB.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::DragAsUI (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example2_VBNET.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::DragAsUI (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example2_CSharp.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::Drag (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_VB.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::Drag (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_VBNET.htm)
- [Rotate Assembly Component on Axis Using IDragOperator::Drag (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Rotate_Assembly_Component_on_Axis_Example_CSharp.htm)

## See Also

- `IDragOperator.IAddComponent`
