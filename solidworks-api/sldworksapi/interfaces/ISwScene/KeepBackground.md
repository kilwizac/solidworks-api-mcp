---
type: property
interface: ISwScene
member: KeepBackground
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.KeepBackground

Gets or sets whether to retain the background when replacing the scene.

## Signature

```csharp
System.Boolean KeepBackground {get; set;}
```

## Return Value

True to retain the background when replacing a scene, false to not

## Remarks

This property is valid only if ISwScene::BackgroundType is set to one of the following:
- swSceneBackgroundType_e.swBackgroundType_Image
- swSceneBackgroundType_e.swBackgroundType_Graduated
- swSceneBackgroundType_e.swBackgroundType_Plain

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

See the ISwScene examples.
