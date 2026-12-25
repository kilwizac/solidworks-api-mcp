---
type: method
interface: IModelDocExtension
member: IGetDecals
returns: Decal
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, ui]
---

# IModelDocExtension.IGetDecals

Gets the decals applied to the model.

## Signature

```csharp
Decal IGetDecals(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of decals

## Return Value

- in-process, unmanaged C++: Pointer to an array of decals

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IModelDocExtension::GetDecalsCount to get the value of Count.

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
- `IModelDocExtension.HideDecal`
- `IModelDocExtension.MoveDecal`
- `IModelDocExtension.ReverseDecalsOrder`
