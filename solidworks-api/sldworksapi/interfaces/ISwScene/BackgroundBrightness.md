---
type: property
interface: ISwScene
member: BackgroundBrightness
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.BackgroundBrightness

Gets or sets the brightness of the background.

## Signature

```csharp
System.Double BackgroundBrightness {get; set;}
```

## Return Value

Brightness

## Remarks

This property is valid only when:
- a ray-trace rendering engine is activated
- ISwScene::BackgroundType is not swSceneBackgroundType_e.swBackgroundType_None

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0
