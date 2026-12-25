---
type: property
interface: ISwScene
member: FloorReflections
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.FloorReflections

Gets or sets whether to show reflections of the model on the scene floor.

## Signature

```csharp
System.Boolean FloorReflections {get; set;}
```

## Return Value

True to show reflections, false to not

## Remarks

This property is valid only if ISwScene::FloorShadows is set to true.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

See the ISwScene examples.
