---
type: method
interface: ISketchManager
member: IGetSketchBlockDefinitions
returns: SketchBlockDefinition
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchManager.IGetSketchBlockDefinitions

Gets all of the block definitions.

## Signature

```csharp
SketchBlockDefinition IGetSketchBlockDefinitions(System.Int32 BlockDefCount)
```

## Parameters

- `BlockDefCount` (System.Int32): Number of block definitions

## Return Value

- in-process, unmanaged C++: Pointer to an array of block definitions

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISketchManager::GetSketchBlockDefinitionCount to get the value of BlockDefCount.

See Block Definitions and Block Instances for details.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchManager.GetSketchBlockDefinitions`
