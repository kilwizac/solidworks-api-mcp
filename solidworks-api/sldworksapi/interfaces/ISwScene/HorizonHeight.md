---
type: property
interface: ISwScene
member: HorizonHeight
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.HorizonHeight

Gets or sets the height on the high dynamic range imaging (HDRI) scene sphere where the scene floor starts to flatten.

## Signature

```csharp
System.Double HorizonHeight {get; set;}
```

## Return Value

0.0 <= Horizon height <= 1.0

## Remarks

This property is valid only if ISwScene::FlattenFloor is set to true.

## Availability

SOLIDWORKS 2015 SP0 and later

## Examples

- [ISwScene](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISwScene.html)
