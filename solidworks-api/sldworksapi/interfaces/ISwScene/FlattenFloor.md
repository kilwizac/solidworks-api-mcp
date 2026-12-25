---
type: property
interface: ISwScene
member: FlattenFloor
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.FlattenFloor

Get or sets whether to flatten the floor of a spherical environment to improve the look of models that naturally rest on flat floors.

## Signature

```csharp
System.Boolean FlattenFloor {get; set;}
```

## Return Value

True to flatten the floor, false to not

## Remarks

This property is valid only if ISwScene::BackgroundType is swSceneBackgroundType_e.swBackgroundType_UseEnvironment.

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [ISwScene](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISwScene.html)
