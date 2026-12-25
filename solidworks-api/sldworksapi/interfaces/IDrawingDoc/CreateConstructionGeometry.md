---
type: method
interface: IDrawingDoc
member: CreateConstructionGeometry
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateConstructionGeometry

Sets the selected sketch segments to be construction geometry instead of sketch geometry.

## Signature

```csharp
void CreateConstructionGeometry()
```

## Remarks

This method ignores construction geometry when it generates the solid body.

## See Also

- `ISketchManager.CreateConstructionGeometry`
