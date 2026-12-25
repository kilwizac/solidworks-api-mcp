---
type: property
interface: IDrawingComponent
member: Component
returns: Component2
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [drawings]
readonly: true
---

# IDrawingComponent.Component

Gets the assembly component referenced in this drawing component.

## Signature

```csharp
Component2 Component {get;}
```

## Return Value

Associated IComponent2 object for the referenced assembly document

## Remarks

The associated IComponent2 object should have the same properties as the referenced configuration. For example, if the component is suppressed in the reference configuration, then the returned component should also be suppressed.

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12.0

## Examples

- [Get Components in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VB.htm)
- [Get Components in Drawing View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_VBNET.htm)
- [Get Components in Drawing View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Components_in_Drawing_View_Example_CSharp.htm)
- [Select Drawing Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Drawing_Component_Example_CSharp.htm)
- [Select Drawing Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Drawing_Component_Example_VBNET.htm)
- [Select Drawing Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Drawing_Component_Example_VB.htm)
