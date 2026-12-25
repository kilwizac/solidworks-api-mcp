---
type: method
interface: ICollisionDetectionManager
member: IsCollisionPresent
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies]
---

# ICollisionDetectionManager.IsCollisionPresent

Performs collision detection analysis between all groups of components.

## Signature

```csharp
System.Int32 IsCollisionPresent(System.Boolean TreatContactAsCollision)
```

## Parameters

- `TreatContactAsCollision` (System.Boolean): True to treat touching faces/edges/vertices as colliding, false to require solid bodies to overlap in a finite volume

## Return Value

Return code as defined in swCollisionDetectionResults_e

## Remarks

This method takes less time to run than ICollisionDetectionManager::GetCollisions.

## Availability

SOLIDWORKS 2019 FCS, Revision Number 27.0

## Examples

See the ICollisionDetectionManager example.
