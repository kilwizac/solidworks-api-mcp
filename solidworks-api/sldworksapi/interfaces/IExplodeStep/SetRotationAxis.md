---
type: method
interface: IExplodeStep
member: SetRotationAxis
returns: void
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
---

# IExplodeStep.SetRotationAxis

Sets the rotation axis (manipulator index and entity) for this regular explode step.

## Signature

```csharp
void SetRotationAxis(System.Object RotationAxis, System.Int32 RotAxisIndex)
```

## Parameters

- `RotationAxis` (System.Object): Rotation axis entity
- `RotAxisIndex` (System.Int32): Rotation manipulator index as defined in swRotationAxisIndex_e

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IExplodeStep.GetRotationAxis`
