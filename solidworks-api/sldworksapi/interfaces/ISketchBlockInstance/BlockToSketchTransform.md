---
type: property
interface: ISketchBlockInstance
member: BlockToSketchTransform
returns: MathTransform
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
readonly: true
---

# ISketchBlockInstance.BlockToSketchTransform

Gets the MathTransform required to transform coordinates from the sketch block space to the host sketch space.

## Signature

```csharp
MathTransform BlockToSketchTransform {get;}
```

## Return Value

Math transform

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `ISketchBlockInstance.GetSketch`
