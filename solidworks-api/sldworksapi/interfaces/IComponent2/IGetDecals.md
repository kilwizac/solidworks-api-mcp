---
type: method
interface: IComponent2
member: IGetDecals
returns: Decal
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [assemblies]
---

# IComponent2.IGetDecals

Gets the decals applied to this component.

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

Before calling this method, call IComponent2::GetDecalsCount to get the value of Count.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IComponent2.GetDecals`
