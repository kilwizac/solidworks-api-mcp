---
type: method
interface: IModelDocExtension
member: UpdateRenderMaterialsInSceneGraph
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.UpdateRenderMaterialsInSceneGraph

Sets whether to update the appearances in the graphics area in the model.

## Signature

```csharp
void UpdateRenderMaterialsInSceneGraph(System.Boolean AddToSG)
```

## Parameters

- `AddToSG` (System.Boolean): True to update the appearances in the graphics area, false to not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IModelDocExtension.AddDefaultRenderMaterial`
- `IModelDocExtension.AddRenderMaterial`
- `IModelDocExtension.CreateRenderMaterial`
- `IModelDocExtension.DeleteRenderMaterial`
- `IModelDocExtension.GetMaterial`
- `IModelDocExtension.GetRenderMaterials`
- `IModelDocExtension.GetRenderMaterialsCount`
- `IModelDocExtension.IGetRenderMaterials`
- `IRenderMaterial`
