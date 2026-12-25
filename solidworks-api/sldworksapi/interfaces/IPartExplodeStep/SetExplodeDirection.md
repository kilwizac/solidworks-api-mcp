---
type: method
interface: IPartExplodeStep
member: SetExplodeDirection
returns: void
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents, parts]
---

# IPartExplodeStep.SetExplodeDirection

Sets the explode direction (manipulator index and entity) for this explode step.

## Signature

```csharp
void SetExplodeDirection(System.Object ExplodeDirection, System.Int32 ExplDirIndex)
```

## Parameters

- `ExplodeDirection` (System.Object): Explode direction entity (e.g., IEdge, IFace2, IRefAxis)
- `ExplDirIndex` (System.Int32): Explode direction manipulator index as defined in swExplodeDirectionIndex_e

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IPartExplodeStep.GetExplodeDirection`
