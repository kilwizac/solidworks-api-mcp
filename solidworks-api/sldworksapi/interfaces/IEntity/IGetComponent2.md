---
type: method
interface: IEntity
member: IGetComponent2
returns: Component2
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [documents]
---

# IEntity.IGetComponent2

Gets the owning component for this entity.

## Signature

```csharp
Component2 IGetComponent2()
```

## Return Value

Pointer to the component that owns this entity

## Remarks

You can use ISelectionMgr::GetSelectedObject6 to get the selected object in the assembly, then use the entity object representing that face or edge object to call this method.

This method works only when you get the IEntity object directly from the assembly document or from an assembly entity that is displayed in a drawing document.

## See Also

- `IEntity.GetComponent`
- `IAnnotation.GetAttachedEntities2`
- `IAttribute.IGetEntity2`
- `IAttribute.GetEntityState`
- `IComponent2.IGetCorrespondingEntity`
- `IEntity.GetSafeEntity`
- `IFaultEntity.Entity`
- `IModelDocExtension.GetCorrespondingEntity`
- `IPartDoc.IGetEntityName`
- `IPartDoc.IGetNamedEntities`
- `IView.IGetVisibleEntities`
