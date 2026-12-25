---
type: method
interface: IEntity
member: GetSafeEntity
returns: Entity
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents]
---

# IEntity.GetSafeEntity

Gets a safe entity.

## Signature

```csharp
Entity GetSafeEntity()
```

## Return Value

Pointer to the IEntity object

## Remarks

A safe entity is an entity that continues to be valid after rebuilds until the pointer becomes invalid if the entity object to which it points is deleted.

To determine if an entity is safe, use the IEntity::IsSafe property. This property is read-only and does not persist from session to session.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Faces Affected By Scale Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Faces_Affected_by_Scale_Feature_Example_VB.htm)
- [Use Safe Entity (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Use_Safe_Entity_Example_VB.htm)

## See Also

- `IBody2.GetSafeBody`
- `IBody2.IsSafe`
