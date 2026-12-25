---
type: method
interface: IRenderMaterial
member: IGetEntities
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [ui]
---

# IRenderMaterial.IGetEntities

Gets the entities on which this appearance is applied.

## Signature

```csharp
System.Object IGetEntities(System.Int32 Count)
```

## Parameters

- `Count` (System.Int32): Number of entities

## Return Value

- in-process, unmanaged C++: Pointer to an array of entities on which this appearance is applied

- VBA, VB.NET, C#, and C++/CLI: Not supported
  See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call IRenderMaterial::GetEntitiesCount to get the value of Count.

## See Also

- `IRenderMaterial.GetEntities`
- `IRenderMaterial.AddEntity`
- `IRenderMaterial.RemoveAllEntities`
