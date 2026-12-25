---
type: method
interface: IRenderMaterial
member: GetEntitiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [ui]
---

# IRenderMaterial.GetEntitiesCount

Gets the number of entities on which this appearance was applied.

## Signature

```csharp
System.Int32 GetEntitiesCount()
```

## Return Value

Number of entities on which this appearance was applied

## Remarks

Call this method before calling IRenderMaterial::IGetEntities to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## See Also

- `IRenderMaterial.AddEntity`
- `IRenderMaterial.GetEntities`
- `IRenderMaterial.RemoveAllEntities`
