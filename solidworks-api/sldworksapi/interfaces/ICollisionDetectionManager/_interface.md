---
type: interface
interface: ICollisionDetectionManager
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies]
---

# ICollisionDetectionManager

Allows access to the collision detection manager.

## Remarks

The purpose of this interface, ICollisionDetectionGroup, and ICollision is to provide dynamic, high-efficiency collision detection among groups of components. Collision detection is performed exclusively between collision groups: neither within collision groups nor outside of them.

Please use IInterferenceDetectionMgr if you need to perform static interference detection between components.

Collision detection may be thought of as a series of collision detection frames. Each collision detection frame begins by setting a target assembly and two or more collision groups of components that are transformed to move to precise locations in model space. A collision detection frame may or may not end with a collision.

NOTE: If a collision is detected, an ICollision object is created. Be aware that ICollision objects are volatile and should not be cached for later review. ICollision objects are invalidated when a new collision detection frame begins or whenever you:
- call ICollisionDetectionManager::IsCollisionPresent.
- call ICollisionDetectionManager::GetCollisions.
- apply new transforms to collision group components.
- create new or modify existing collision groups.
- set a new target assembly.

Because you cannot save ICollision objects for later review, you should record the collision detection frame setup and any resulting collision components and transforms before the next collision detection frame begins.

The workflow to detect collisions:
1. Call ICollisionDetectionManager::SetAssembly to set the target assembly for collision detection.
2. Call ICollisionDetectionManager::CreateGroup to create two collision groups.
3. Call ICollisionDetectionGroup::SetComponents to populate each collision group.
4. Use ICollisionDetectionGroup::ApplyTransforms to transform components into working positions.
5. Call ICollisionDetectionManager::IsCollisionPresent and/or ICollisionDetectionManager::GetCollisions to detect collisions.
6. Inspect any resulting ICollision objects. (See the NOTE above.)
7. Repeat steps 4-6 if you want to apply new transforms for the next collision detection frame.
8. Repeat steps 2-6 if you want to change collision groups.
9. Repeat steps 1-6 if you want to change the target assembly.

## Availability

Listed as new in SOLIDWORKS 2019 SP0 by the release notes.

## Examples

- [Manage Collision Detection (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Manage_Collision_Detection_Example_CSharp.htm)
- [Example on the help page of ICollisionDetectionManager](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICollisionDetectionManager.html)

## Accessors

- `ISldWorks.GetCollisionDetectionManager`
