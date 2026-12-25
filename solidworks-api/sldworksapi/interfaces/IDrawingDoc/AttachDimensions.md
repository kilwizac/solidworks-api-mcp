---
type: method
interface: IDrawingDoc
member: AttachDimensions
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, dimensions, drawings, ui]
---

# IDrawingDoc.AttachDimensions

Attaches unattached dimensions.

## Signature

```csharp
void AttachDimensions()
```

## Remarks

This method tries to reattach dimensions, for example, in an imported DXF file.

## See Also

- `IDrawingDoc.Dimensions`
- `IDrawingDoc.InsertBaseDim`
- `IDrawingDoc.InsertModelAnnotations3`
- `IDrawingDoc.InsertModelDimensions`
