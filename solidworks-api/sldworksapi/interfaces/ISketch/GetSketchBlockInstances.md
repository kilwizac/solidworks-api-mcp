---
type: method
interface: ISketch
member: GetSketchBlockInstances
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketch.GetSketchBlockInstances

Gets the block instances in this sketch (i.e., the sketch under which the block instances are displayed in the FeatureManager design tree).

## Signature

```csharp
System.Object GetSketchBlockInstances()
```

## Return Value

Array containing the block instances in this sketch

## Remarks

See Block Definitions and Block Instances for details.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketch.GetSketchBlockInstanceCount`
- `ISketch.IGetSketchBlockInstances`
- `ISketchBlockInstance`
- `ISketchBlockDefinition`
