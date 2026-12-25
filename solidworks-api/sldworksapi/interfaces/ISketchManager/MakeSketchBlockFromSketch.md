---
type: method
interface: ISketchManager
member: MakeSketchBlockFromSketch
returns: SketchBlockDefinition
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchManager.MakeSketchBlockFromSketch

Creates a block definition at the specified location using all of the sketch entities in the active sketch.

## Signature

```csharp
SketchBlockDefinition MakeSketchBlockFromSketch(MathPoint InsertionPoint, Sketch Sketch)
```

## Parameters

- `InsertionPoint` (MathPoint): Insertion point, which is a 2D point with z = 0.0, for the block definition
- `Sketch` (Sketch): Sketch to use

## Return Value

Block definition

## Remarks

See Block Definitions and Block Instances for details.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchManager.MakeSketchBlockFromFile`
- `ISketchManager.MakeSketchBlockFromSelected`
