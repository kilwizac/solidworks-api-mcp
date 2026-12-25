---
type: property
interface: ISwScene
member: BackgroundTopGradientColor
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.BackgroundTopGradientColor

Gets or sets the background color of this scene.

## Signature

```csharp
System.Int32 BackgroundTopGradientColor {get; set;}
```

## Return Value

RGB color

## Remarks

| If ISwScene::BackgroundType is... | Then this property sets... |
|---|---|
| swSceneBackgroundType_e.swBackgroundType_Plain | a single background color. |
| swSceneBackgroundType_e.swBackgroundType_Graduated | the top color in the graduated range of background colors; Use ISwScene::BackgroundBottomGradientColor to set the bottom color in the graduated range of background colors. |

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [ISwScene](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISwScene.html)
