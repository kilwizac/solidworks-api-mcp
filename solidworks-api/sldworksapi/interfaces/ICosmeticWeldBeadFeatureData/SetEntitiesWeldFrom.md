---
type: method
interface: ICosmeticWeldBeadFeatureData
member: SetEntitiesWeldFrom
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# ICosmeticWeldBeadFeatureData.SetEntitiesWeldFrom

Sets the weld-from entities for this cosmetic weld bead, which was created using weld geometry.

## Signature

```csharp
void SetEntitiesWeldFrom(System.Object Entities)
```

## Parameters

- `Entities` (System.Object): Array of weld-from entities of faces or edges (see Remarks)

## Remarks

The weld-from entities must be the same type of entities; e.g., all faces or all edges.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ICosmeticWeldBeadFeatureData.GetEntitiesWeldFrom`
- `ICosmeticWeldBeadFeatureData.GetEntitiesWeldTo`
- `ICosmeticWeldBeadFeatureData.SetEntitiesWeldTo`
