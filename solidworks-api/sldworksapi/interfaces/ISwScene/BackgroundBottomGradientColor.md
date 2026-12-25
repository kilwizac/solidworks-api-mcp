---
type: property
interface: ISwScene
member: BackgroundBottomGradientColor
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.BackgroundBottomGradientColor

Gets or sets the bottom color of the graduated range of background colors of this scene.

## Signature

```csharp
System.Int32 BackgroundBottomGradientColor {get; set;}
```

## Return Value

RGB color

## Remarks

This property is valid only if ISwScene::BackgroundType is swSceneBackgroundType_e.swBackgroundType_Graduated.

Set the top color of the graduated range of background colors with ISwScene::BackgroundTopGradientColor.

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [ISwScene](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISwScene.html)
