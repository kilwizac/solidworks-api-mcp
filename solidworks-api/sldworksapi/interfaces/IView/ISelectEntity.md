---
type: method
interface: IView
member: ISelectEntity
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [drawings, selections, ui]
---

# IView.ISelectEntity

Selects an entity in this drawing view.

## Signature

```csharp
System.Boolean ISelectEntity(Entity Entity, System.Boolean AppendFlag)
```

## Parameters

- `Entity` (Entity): Entity
- `AppendFlag` (System.Boolean): True appends the entity to the selection list, false replaces the selection list with the entity

## Return Value

True if the entity was selected, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IView.SelectEntity`
- `IModelDocExtension.SelectAll`
