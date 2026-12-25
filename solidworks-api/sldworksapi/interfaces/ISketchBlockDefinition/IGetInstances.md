---
type: method
interface: ISketchBlockDefinition
member: IGetInstances
returns: SketchBlockInstance
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockDefinition.IGetInstances

Gets all of the block instances of this block definition.

## Signature

```csharp
SketchBlockInstance IGetInstances(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of block instances

## Return Value

- in-process, unmanaged C++: Pointer to an array of all of the block instances

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISketchBlockDefinition::GetInstanceCount before calling this method to get the value of Count.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockDefinition.GetInstances`
