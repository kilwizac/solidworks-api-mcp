---
type: method
interface: IView
member: SelectEntity
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [drawings, selections, ui]
---

# IView.SelectEntity

Selects an entity in this drawing view.

## Signature

```csharp
System.Boolean SelectEntity(System.Object Entity, System.Boolean AppendFlag)
```

## Parameters

- `Entity` (System.Object): Entity
- `AppendFlag` (System.Boolean): True appends the entity to the selection list, false replaces the selection list with the entity

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Layer for Selected View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Layer_for_Selected_View_Example_VB.htm)
- [Dimension Edge in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Dimension_Edge_in_Drawing_Example_VB.htm)
- [Select Entity in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Entity_in_Drawing_View_Example_VB.htm)

## See Also

- `IView.ISelectEntity`
- `IModelDocExtension.SelectAll`
