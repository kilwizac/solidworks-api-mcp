---
type: method
interface: IModelDocExtension
member: GetDecalsCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.GetDecalsCount

Gets the number of decals applied to this model.

## Signature

```csharp
System.Int32 GetDecalsCount()
```

## Return Value

Number of decals applied to this model

## Remarks

Call this method before calling IModelDocExtension::GetDecals to get the size of the array for that method.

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
- `IModelDocExtension.GetDecal`
- `IModelDocExtension.GetDecals`
- `IModelDocExtension.HideDecal`
- `IModelDocExtension.MoveDecal`
- `IModelDocExtension.ReverseDecalsOrder`
