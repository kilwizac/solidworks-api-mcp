---
type: method
interface: IModelDoc2
member: InsertCutSurface
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.InsertCutSurface

Obsolete. Superseded by IFeatureManager::InsertCutSurface.

## Signature

```csharp
void InsertCutSurface(System.Boolean Flip, System.Int32 KeepPieceIndex)
```

## Parameters

- `Flip` (System.Boolean): True to flip the direction, false to not
- `KeepPieceIndex` (System.Int32): Piece to keep if there is ambiguity

## Remarks

When there is ambiguity in the result of a cut, KeepPieceIndex is used to resolve which of the possible results is used. This can be set to -1 if there is no ambiguity; otherwise, it should be the index of the result, starting from 0 (up to one less than the possible number of outcomes).

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISurfaceCutFeatureData`
