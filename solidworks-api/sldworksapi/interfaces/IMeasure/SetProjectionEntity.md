---
type: method
interface: IMeasure
member: SetProjectionEntity
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [documents]
---

# IMeasure.SetProjectionEntity

Sets the face or plane to which to project the measured distance.

## Signature

```csharp
System.Boolean SetProjectionEntity(System.Object Entity)
```

## Parameters

- `Entity` (System.Object): Face or plane

## Return Value

True if Entity is set, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IMeasure.Projection`
- `IMeasure.ProjectionOption`
