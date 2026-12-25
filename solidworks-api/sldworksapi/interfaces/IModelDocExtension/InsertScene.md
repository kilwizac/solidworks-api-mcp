---
type: method
interface: IModelDocExtension
member: InsertScene
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.InsertScene

Applies the specified scene to the model.

## Signature

```csharp
System.Boolean InsertScene(System.String SceneDefinitionFile)
```

## Parameters

- `SceneDefinitionFile` (System.String): Fully qualified path and filename for the scene

## Return Value

True if the specified scene is displayed, false if not

## Remarks

RealView graphics must be enabled to apply and view scenes.

Call IModelView::GraphicsRedraw or IModelView::IGraphicsRedraw to repaint the graphics area.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get Render References (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Render_References_Example_CSharp.htm)
- [Get Render References (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Render_References_Example_VBNET.htm)
- [Get Render References (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Render_References_Example_VB.htm)

## See Also

- `IModelDocExtension.DeleteScene`
- `IModelDocExtension.GetRenderCustomReferences`
- `IModelDocExtension.GetRenderStockReferences`
- `IConfiguration.GetScene`
