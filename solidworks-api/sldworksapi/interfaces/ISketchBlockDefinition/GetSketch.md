---
type: method
interface: ISketchBlockDefinition
member: GetSketch
returns: Sketch
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [sketches]
---

# ISketchBlockDefinition.GetSketch

Gets the underlying sketch of this block definition.

## Signature

```csharp
Sketch GetSketch()
```

## Return Value

Underlying sketch

## Remarks

The returned sketch defines this block. The sketch does not appear in the FeatureManager tree.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
