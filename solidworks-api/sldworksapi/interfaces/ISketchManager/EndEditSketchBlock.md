---
type: method
interface: ISketchManager
member: EndEditSketchBlock
returns: void
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchManager.EndEditSketchBlock

Saves or discards your edits of the block and then ends the current editing session of this block.

## Signature

```csharp
void EndEditSketchBlock(System.Boolean AcceptChanges)
```

## Parameters

- `AcceptChanges` (System.Boolean): True to save your edits, false to discard them

## Remarks

Use ISketchManager::EditSketchBlock to put the block in edit mode.

See Block Definitions and Block Instances for details.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockDefinition`
