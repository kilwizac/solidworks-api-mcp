---
type: method
interface: ICosmeticWeldBeadFeatureData
member: SetEntitiesWeldTo
returns: void
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [features]
---

# ICosmeticWeldBeadFeatureData.SetEntitiesWeldTo

Sets the weld-to entities for this cosmetic weld bead, which was created using weld geometry.

## Signature

```csharp
void SetEntitiesWeldTo(System.Object Entities)
```

## Parameters

- `Entities` (System.Object): Array of weld-to entities of faces or edges (see Remarks)

## Remarks

The weld-to entities must be the same type of entities; e.g., all faces or all edges.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## See Also

- `ICosmeticWeldBeadFeatureData.GetEntitiesWeldTo`
- `ICosmeticWeldBeadFeatureData.GetEntitiesWeldFrom`
- `ICosmeticWeldBeadFeatureData.SetEntitiesWeldFrom`
