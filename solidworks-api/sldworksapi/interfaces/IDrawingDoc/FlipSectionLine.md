---
type: method
interface: IDrawingDoc
member: FlipSectionLine
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, drawings, ui]
---

# IDrawingDoc.FlipSectionLine

Flips the cut direction of the selected section line.

## Signature

```csharp
void FlipSectionLine()
```

## Remarks

SOLIDWORKS creates the corresponding section view, if one exists, on the next rebuild.

## See Also

- `IDrawingDoc.CreateSectionView`
- `IDrawingDoc.CreateSectionViewAt4`
- `IDrSection`
