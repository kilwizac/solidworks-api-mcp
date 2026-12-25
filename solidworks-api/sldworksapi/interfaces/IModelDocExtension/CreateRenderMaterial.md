---
type: method
interface: IModelDocExtension
member: CreateRenderMaterial
returns: RenderMaterial
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.CreateRenderMaterial

Creates an appearance for this model.

## Signature

```csharp
RenderMaterial CreateRenderMaterial(System.String PathName)
```

## Parameters

- `PathName` (System.String): Fully qualified or relative path and filename of the appearance to add to the model

## Return Value

Appearance

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Add and Delete Appearances from Specific Display States (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_CSharp.htm)
- [Add and Delete Appearances from Specific Display States (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VBNET.htm)
- [Add and Delete Appearances from Specific Display States (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VB.htm)

## See Also

- `IRenderMaterial`
- `IModelDocExtension.GetRenderMaterials`
- `IModelDocExtension.GetRenderMaterialsCount`
- `IModelDocExtension.IGetRenderMaterials`
- `IModelDocExtension.UpdateRenderMaterialsInSceneGraph`
