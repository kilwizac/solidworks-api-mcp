---
type: method
interface: ICollisionDetectionGroup
member: ApplyTransforms
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2019 SP0
categories: [assemblies]
---

# ICollisionDetectionGroup.ApplyTransforms

Applies the specified transforms to the components in this collision detection group.

## Signature

```csharp
System.Int32 ApplyTransforms(System.Object ComponentTransforms)
```

## Parameters

- `ComponentTransforms` (System.Object): Array of IMathTransform

## Return Value

Result code as defined in swCollisionGroupApplyTransformErrors_e

## Availability

SOLIDWORKS 2019 SP0 and later

## Examples

- [ICollisionDetectionManager](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ICollisionDetectionManager.html)
