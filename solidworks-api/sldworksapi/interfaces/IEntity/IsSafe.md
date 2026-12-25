---
type: property
interface: IEntity
member: IsSafe
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [documents]
readonly: true
---

# IEntity.IsSafe

Gets whether this IEntity object survived a rebuild.

## Signature

```csharp
System.Boolean IsSafe {get;}
```

## Return Value

True if the IEntity object survived the rebuild, false if not

## Remarks

The IEntity::IsSafe property is read-only and does not persist from session to session. To make an entity safe, use IEntity::GetSafeEntity.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0
