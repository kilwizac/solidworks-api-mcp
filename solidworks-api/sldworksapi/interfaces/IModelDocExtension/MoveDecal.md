---
type: method
interface: IModelDocExtension
member: MoveDecal
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.MoveDecal

Moves the decal up or down in the list of decals applied to the model.

## Signature

```csharp
System.Boolean MoveDecal(System.Int32 DecalID, System.Boolean MoveUp)
```

## Parameters

- `DecalID` (System.Int32): Decal ID
- `MoveUp` (System.Boolean): True to move the decal up in the list of decals, false to move the decal down in the list of decals

## Return Value

True if the decal is moved up or down in the list of decals, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IDecal`
- `IModelDocExtension.AddDecal`
- `IModelDocExtension.CreateDecal`
- `IModelDocExtension.DeleteAllDecals`
- `IModelDocExtension.DeleteDecal`
- `IModelDocExtension.GetDecal`
- `IModelDocExtension.GetDecals`
- `IModelDocExtension.GetDecalsCount`
- `IModelDocExtension.HideDecal`
- `IModelDocExtension.UpdateRenderMaterialsInSceneGraph`
