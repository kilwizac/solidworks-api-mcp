---
type: method
interface: IPartExplodeStep
member: GetExplodeDirection
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2020 SP0
categories: [documents, parts]
---

# IPartExplodeStep.GetExplodeDirection

Gets the explode direction (manipulator index and entity) for this explode step.

## Signature

```csharp
System.Object GetExplodeDirection(out System.Int32 ExplDirIndex)
```

## Parameters

- `ExplDirIndex` (System.Int32): Explode direction manipulator index as defined in swExplodeDirectionIndex_e

## Return Value

Explode direction entity (e.g., IEdge, IFace2, IRefAxis); Nothing or null if an explode direction entity was not selected during creation of this explode step

## Availability

SOLIDWORKS 2020 FCS, Revision Number 28.0

## See Also

- `IPartExplodeStep.SetExplodeDirection`
