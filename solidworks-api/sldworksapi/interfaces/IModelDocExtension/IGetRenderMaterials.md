---
type: method
interface: IModelDocExtension
member: IGetRenderMaterials
returns: RenderMaterial
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.IGetRenderMaterials

Obsolete. Superseded by IModelDocExtension::GetRenderMaterials2.

## Signature

```csharp
RenderMaterial IGetRenderMaterials(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of appearance

## Return Value

- unmanaged C++: Pointer to an array of appearances

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IModelDocExtension::GetRenderMaterialsCount to get the value of Count.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IRenderMaterial`
- `IModelDocExtension.AddDefaultRenderMaterial`
- `IModelDocExtension.AddRenderMaterial`
- `IModelDocExtension.CreateRenderMaterial`
- `IModelDocExtension.DeleteRenderMaterial`
- `IModelDocExtension.GetMaterial`
- `IModelDocExtension.GetRenderMaterials`
- `IModelDocExtension.UpdateRenderMaterialsInSceneGraph`
