---
type: method
interface: IComponent2
member: GetCorrespondingEntity
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [assemblies]
---

# IComponent2.GetCorrespondingEntity

Gets the entity that corresponds with the Dispatch pointer in the context of the component.

## Signature

```csharp
System.Object GetCorrespondingEntity(System.Object Entity)
```

## Parameters

- `Entity` (System.Object): Pointer to the Dispatch object of an entity (vertex, face, or edge)

## Return Value

Pointer to the corresponding object in the context of the component

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IComponent2.GetCorresponding`
- `IComponent2.IGetCorrespondingEntity`
- `IModelDocExtension.GetCorresponding`
- `IModelDocExtension.GetCorrespondingEntity`
