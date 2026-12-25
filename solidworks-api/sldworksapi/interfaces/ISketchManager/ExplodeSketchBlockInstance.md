---
type: method
interface: ISketchManager
member: ExplodeSketchBlockInstance
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchManager.ExplodeSketchBlockInstance

Explodes the specified block instance.

## Signature

```csharp
void ExplodeSketchBlockInstance(SketchBlockInstance LpSketchBlockInstance)
```

## Parameters

- `LpSketchBlockInstance` (SketchBlockInstance): Block instance to explode

## Remarks

If this is the only or last block instance, then:
- All sketch entities in the block instances are copied to the owning sketch of the block instance.
- Source block definition is destroyed.

See Block Definitions and Block Instances for details.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockInstance`
