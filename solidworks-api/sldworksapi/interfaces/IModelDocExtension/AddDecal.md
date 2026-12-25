---
type: method
interface: IModelDocExtension
member: AddDecal
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.AddDecal

Adds a decal to the model.

## Signature

```csharp
System.Boolean AddDecal(Decal PDecal, out System.Int32 DecalID)
```

## Parameters

- `PDecal` (Decal): Decal
- `DecalID` (System.Int32): Decal ID

## Return Value

True if the decal was added to the model, false if not

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Add Decal (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Decal_Example_VB.htm)
- [Add Decal (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Decal_Example_CSharp.htm)
- [Add Decal (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_Decal_Example_VBNET.htm)

## See Also

- `IDecal`
- `IModelDocExtension.CreateDecal`
- `IModelDocExtension.DeleteAllDecals`
- `IModelDocExtension.DeleteDecal`
- `IModelDocExtension.GetDecal`
- `IModelDocExtension.GetDecals`
- `IModelDocExtension.GetDecalsCount`
- `IModelDocExtension.HideDecal`
- `IModelDocExtension.IGetDecals`
- `IModelDocExtension.MoveDecal`
- `IModelDocExtension.ReverseDecalsOrder`
