---
type: property
interface: ISwScene
member: FitToSWWindow
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.FitToSWWindow

Gets or sets whether to stretch an image to fit the SOLIDWORKS window.

## Signature

```csharp
System.Boolean FitToSWWindow {get; set;}
```

## Return Value

True to stretch an image to fit, false to not

## Remarks

This property is valid only if ISwScene::BackgroundType is swSceneBackgroundType_e.swBackgroundType_Image.

Set the background image with ISwScene::BackgroundImage.

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [ISwScene](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISwScene.html)
