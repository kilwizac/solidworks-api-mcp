---
type: method
interface: IExplodeStep
member: GetExplodeDirection
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2018 SP0
categories: [assemblies]
---

# IExplodeStep.GetExplodeDirection

Gets the explode direction (manipulator index and entity) for this explode step.

## Signature

```csharp
System.Object GetExplodeDirection(out System.Int32 ExplDirIndex)
```

## Parameters

- `ExplDirIndex` (System.Int32): Explode direction manipulator index as defined in swExplodeDirectionIndex_e; valid only for regular explode steps

## Return Value

Explode direction entity; Nothing or null if an explode direction entity was not selected during creation of this explode step

## Remarks

This method is not valid for subassembly explode steps.

## Availability

SOLIDWORKS 2018 FCS, Revision Number 26.0

## See Also

- `IExplodeStep.SetExplodeDirection`
