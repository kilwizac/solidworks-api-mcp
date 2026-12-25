---
type: method
interface: IModelDocExtension
member: GetCameraDefinition
returns: Camera
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, ui]
---

# IModelDocExtension.GetCameraDefinition

Gets a camera, but does not add the newly created camera to the model.

## Signature

```csharp
Camera GetCameraDefinition()
```

## Remarks

The model is unchanged.

You should find this method helpful when developing a renderer add-in.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## See Also

- `IModelDocExtension.InsertCamera`
- `IModelDocExtension.GetCameraById`
- `IModelDocExtension.GetCameraCount`
