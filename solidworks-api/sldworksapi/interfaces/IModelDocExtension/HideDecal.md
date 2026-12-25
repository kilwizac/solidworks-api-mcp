---
type: method
interface: IModelDocExtension
member: HideDecal
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.HideDecal

Hides or shows the specified decal applied to this model.

## Signature

```csharp
System.Boolean HideDecal(System.Int32 DecalID, System.Boolean Hide)
```

## Parameters

- `DecalID` (System.Int32): Decal ID
- `Hide` (System.Boolean): True to hide the decal, false to show it

## Return Value

True if the decal is hidden or shown, false if not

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
- `IModelDocExtension.IGetDecals`
- `IModelDocExtension.MoveDecal`
- `IModelDocExtension.ReverseDecalsOrder`
