---
type: property
interface: ISwScene
member: FloorRotation
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.FloorRotation

Gets or sets the rotation of the scene floor relative to the environment of this scene.

## Signature

```csharp
System.Double FloorRotation {get; set;}
```

## Return Value

0.0 <= Rotation in degrees <= 360.0

## Remarks

This property is valid only if ISwScene::FloorAutoSize is false.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

See the ISwScene examples.
