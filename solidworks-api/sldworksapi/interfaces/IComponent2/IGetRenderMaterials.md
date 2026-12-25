---
type: method
interface: IComponent2
member: IGetRenderMaterials
returns: RenderMaterial
docset: sldworksapi
deprecated: true
since_version: 2008 SP0
categories: [assemblies]
---

# IComponent2.IGetRenderMaterials

Obsolete. Superseded by IComponent2::GetRenderMaterials2.

## Signature

```csharp
RenderMaterial IGetRenderMaterials(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of appearances

## Return Value

- in-process, unmanaged C++: Pointer to an array of appearances

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IComponent2::GetRenderMaterialsCount to get the value of Count.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IComponent2.GetRenderMaterials`
