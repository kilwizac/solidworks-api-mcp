---
type: method
interface: IExplodeStep
member: GetRotationAxis
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
---

# IExplodeStep.GetRotationAxis

Gets the rotation axis (manipulator index and entity) for this regular explode step.

## Signature

```csharp
System.Object GetRotationAxis(out System.Int32 RotAxisIndex)
```

## Parameters

- `RotAxisIndex` (System.Int32): Rotation manipulator index as defined in swRotationAxisIndex_e

## Return Value

Rotation axis entity; Nothing or null if a rotation axis entity was not selected during creation of this explode step

## Remarks

This method is not valid for subassembly explode steps.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IExplodeStep.SetRotationAxis`
