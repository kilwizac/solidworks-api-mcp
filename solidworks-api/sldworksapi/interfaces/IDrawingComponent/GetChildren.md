---
type: method
interface: IDrawingComponent
member: GetChildren
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings]
---

# IDrawingComponent.GetChildren

Gets the child components for this drawing component.

## Signature

```csharp
System.Object GetChildren()
```

## Return Value

Array of IDrawingComponent objects that are child components of the drawing component

## Remarks

This method traverses the referenced component tree in a given view. Use IDrawingComponent::Visible to get or set the visibility of individual components in the given view.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Create Section View at Specified Location (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Section_View_at_Specified_Location_Example_VB.htm)
- [Get Components' Properties in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_Properties_in_Drawing_View_Example_VB.htm)
- [Hide Drawing Components (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Hide_Drawing_Components_Example_VB.htm)
- [Put Assembly Components in Drawing View on Different Layers (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Put_Assembly_Components_in_Drawing_View_on_Different_Layers_Example_VB.htm)
- [Get Components in Drawing View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_CSharp.htm)
- [Get Components in Drawing View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VBNET.htm)
- [Get Components in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VB.htm)

## See Also

- `IDrawingComponent.GetChildrenCount`
- `IDrawingComponent.IGetChildren`
