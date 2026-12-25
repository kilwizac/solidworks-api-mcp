---
type: method
interface: IExplodeStep
member: SetExplodeDirection
returns: void
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
---

# IExplodeStep.SetExplodeDirection

Sets the explode direction (manipulator index and entity) for this explode step.

## Signature

```csharp
void SetExplodeDirection(System.Object ExplodeDirection, System.Int32 ExplDirIndex)
```

## Parameters

- `ExplodeDirection` (System.Object): Explode direction entity
- `ExplDirIndex` (System.Int32): Explode direction manipulator index as defined in swExplodeDirectionIndex_e; valid only for regular explode steps

## Availability

SOLIDWORKS 2018 SP0 and later

## Examples

- [IExplodeStep](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IExplodeStep.html)

## See Also

- `IExplodeStep.GetExplodeDirection`
