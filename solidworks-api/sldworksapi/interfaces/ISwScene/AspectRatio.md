---
type: property
interface: ISwScene
member: AspectRatio
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: true
---

# ISwScene.AspectRatio

Gets the aspect ratio of the scene floor.

## Signature

```csharp
System.Double AspectRatio {get;}
```

## Return Value

Aspect ratio

## Remarks

To change the aspect ratio, set ISwScene::FixedAspectRatio to false and specify:
- ISwScene::FloorDepth
- ISwScene::FloorWidth

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0
