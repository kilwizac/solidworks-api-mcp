---
type: property
interface: ISwScene
member: FixedAspectRatio
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.FixedAspectRatio

Gets or sets whether to fix the aspect ratio of the scene floor.

## Signature

```csharp
System.Boolean FixedAspectRatio {get; set;}
```

## Return Value

True to fix the aspect ratio of the scene floor, false to allow the scene floor width and height to change independently

## Remarks

If this property is set to true, then you need only specify one of the following:
- ISwScene::FloorDepth
- ISwScene::FloorWidth

To change the aspect ratio, set this property to false and set both of the following:
- ISwScene::FloorDepth
- ISwScene::FloorWidth

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [ISwScene](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISwScene.html)
