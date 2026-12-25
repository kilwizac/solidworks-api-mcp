---
type: method
interface: IModelDocExtension
member: GetDecal
returns: Decal
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.GetDecal

Gets the specified decal in this model.

## Signature

```csharp
Decal GetDecal(System.Int32 ID, System.String Configuration)
```

## Parameters

- `ID` (System.Int32): Decal ID (see Remarks)
- `Configuration` (System.String): Name of the configuration where to get the decal

## Return Value

Decal

## Remarks

The decal ID is the index number of the decal in the model. Call IModelDocExtension::GetDecalsCount to find out the number of decals in the model and their IDs.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Get Mask Types of Each Decal (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Mask_Types_of_Each_Decal_Example_VB.htm)

## See Also

- `IDecal`
- `IModelDocExtension.AddDecal`
- `IModelDocExtension.CreateDecal`
- `IModelDocExtension.DeleteAllDecals`
- `IModelDocExtension.DeleteDecal`
- `IModelDocExtension.GetDecals`
- `IModelDocExtension.GetDecalsCount`
- `IModelDocExtension.HideDecal`
- `IModelDocExtension.IGetDecals`
- `IModelDocExtension.MoveDecal`
- `IModelDocExtension.ReverseDecalsOrder`
