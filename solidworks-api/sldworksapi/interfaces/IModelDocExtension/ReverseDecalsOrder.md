---
type: method
interface: IModelDocExtension
member: ReverseDecalsOrder
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.ReverseDecalsOrder

Reverses the order of the decals on the model.

## Signature

```csharp
System.Boolean ReverseDecalsOrder(System.Int32 DecalID)
```

## Parameters

- `DecalID` (System.Int32): Decal ID

## Return Value

True if the order of the decals is reversed, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Reverse Order of Decals (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Reverse_Order_of_Decals_Example_VB.htm)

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
- `IModelDocExtension.IGetDecals`
- `IModelDocExtension.MoveDecal`
