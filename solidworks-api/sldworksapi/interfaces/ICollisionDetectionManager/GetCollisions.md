---
type: method
interface: ICollisionDetectionManager
member: GetCollisions
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies]
---

# ICollisionDetectionManager.GetCollisions

Gets the collisions detected.

## Signature

```csharp
System.Int32 GetCollisions(System.Boolean TreatContactAsCollision, out System.Object Collisions)
```

## Parameters

- `TreatContactAsCollision` (System.Boolean): True to treat touching faces/edges/vertices as colliding, false to require solid bodies to overlap in a finite volume
- `Collisions` (System.Object): Array of ICollisions

## Return Value

Number of collisions found

## Remarks

Use ICollisionDetectionManager::IsCollisionPresent to determine whether to run this method.

This method can take significantly longer to execute than ICollisionDetectionManager::IsCollisionPresent, because this method might perform the collision detection calculation repeatedly.

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [ICollisionDetectionManager](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICollisionDetectionManager.html)
