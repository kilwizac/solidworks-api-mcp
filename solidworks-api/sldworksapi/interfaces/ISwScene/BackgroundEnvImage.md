---
type: property
interface: ISwScene
member: BackgroundEnvImage
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.BackgroundEnvImage

Gets or sets the environment image of this scene.

## Signature

```csharp
System.String BackgroundEnvImage {get; set;}
```

## Return Value

Fully qualified path to an environment image file

## Remarks

This property is valid only if ISwScene::BackgroundType is swSceneBackgroundType_e.swBackgroundType_UseEnvironment.

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [ISwScene](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISwScene.html)
