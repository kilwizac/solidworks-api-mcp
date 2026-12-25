---
type: method
interface: IComponent2
member: IGetCorrespondingEntity
returns: Entity
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IComponent2.IGetCorrespondingEntity

Gets the entity that corresponds with the Dispatch pointer in the context of the component.

## Signature

```csharp
Entity IGetCorrespondingEntity(Entity PEntity)
```

## Parameters

- `PEntity` (Entity): Pointer to the IEntity object (vertex, face, or edge)

## Return Value

Pointer to the corresponding object in the context of the component

## Availability

SOLIDWORKS 2001Plus FCS, Revision number 10.0

## See Also

- `IComponent2.GetCorresponding`
- `IComponent2.GetCorrespondingEntity`
- `IModelDocExtension.GetCorresponding`
- `IModelDocExtension.GetCorrespondingEntity`
