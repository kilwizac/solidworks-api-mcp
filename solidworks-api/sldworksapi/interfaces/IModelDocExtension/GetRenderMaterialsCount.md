---
type: method
interface: IModelDocExtension
member: GetRenderMaterialsCount
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.GetRenderMaterialsCount

Obsolete. Superseded by IModelDocExtension::GetRenderMaterialsCount2.

## Signature

```csharp
System.Int32 GetRenderMaterialsCount()
```

## Return Value

Number of appearances applied to this model document

## Remarks

Call this method before calling IModelDocExtension::IGetRenderMaterials to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IModelDocExtension.CreateRenderMaterial`
- `IModelDocExtension.GetRenderMaterials`
- `IModelDocExtension.UpdateRenderMaterialsInSceneGraph`
