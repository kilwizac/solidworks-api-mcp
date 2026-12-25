---
type: property
interface: ISwScene
member: BackgroundImage
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [documents]
readonly: false
---

# ISwScene.BackgroundImage

Gets or sets the background image for this scene.

## Signature

```csharp
System.String BackgroundImage {get; set;}
```

## Return Value

Fully qualified path to a background image file

## Remarks

This property is valid only if ISwScene::BackgroundType is swSceneBackgroundType_e.swBackgroundType_Image.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

See the ISwScene examples.

## See Also

- `IModelDoc2.InsertBkgImage`
