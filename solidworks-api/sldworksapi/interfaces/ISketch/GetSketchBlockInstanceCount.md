---
type: method
interface: ISketch
member: GetSketchBlockInstanceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketch.GetSketchBlockInstanceCount

Gets the number of block instances in this sketch (i.e., the sketch under which the block instances are displayed in the FeatureManager design tree).

## Signature

```csharp
System.Int32 GetSketchBlockInstanceCount()
```

## Return Value

Number of block instances in this sketch

## Remarks

Call this method before calling ISketch::IGetSketchBlockInstances to get the size of the array for that method.

See Block Definitions and Block Instances for details.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketch.GetSketchBlockInstances`
- `ISketchBlockInstance`
- `ISketchBlockDefinition`
