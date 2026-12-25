---
type: method
interface: ISketch
member: IGetSketchBlockInstances
returns: SketchBlockInstance
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketch.IGetSketchBlockInstances

Gets the block instances in this sketch (i.e., the sketch under which the block instances are displayed in the FeatureManager design tree).

## Signature

```csharp
SketchBlockInstance IGetSketchBlockInstances(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of block instances in this sketch

## Return Value

- in-process, unmanaged C++: Pointer to an array containing the block instances in this sketch

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Call ISketch::GetSketchBlockInstanceCount before calling this method to get the number of block instances in this sketch.

See Block Definitions and Block Instances for details.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketch.GetSketchBlockInstances`
- `ISketchBlockInstance`
- `ISketchBlockDefinition`
