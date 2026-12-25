---
type: method
interface: IFeatureManager
member: InsertCutSurface
returns: Feature
docset: sldworksapi
deprecated: false
since_version: 2013 SP1
categories: [features]
---

# IFeatureManager.InsertCutSurface

Inserts a surface-cut feature using the preselected surface or plane.

## Signature

```csharp
Feature InsertCutSurface(System.Boolean Flip, System.Int32 KeepPieceIndex, System.Boolean UseFeatScope, System.Boolean UseAutoSelect, System.Object Bodies, out System.Int32 Error)
```

## Parameters

- `Flip` (System.Boolean): True to flip the direction of the cut, false to not
- `KeepPieceIndex` (System.Int32): Piece to keep if there is ambiguity (see Remarks)
- `UseFeatScope` (System.Boolean): True to cut only the bodies passed to Bodies that intersect with the cut, false to cut all bodies that intersect with the cut
- `UseAutoSelect` (System.Boolean): True to automatically cut all bodies that intersect with the cut, false to cut only the bodies passed to Bodies that intersect with the cut
- `Bodies` (System.Object):

  - Array of specific bodies that intersect with the cut
    - UseFeatScope = true
    - UseAutoSelect = false

  - or -

  - Empty array indicating to cut all bodies that intersect with the cut
    - UseFeatScope = false
    - UseAutoSelect = true
- `Error` (System.Int32): Status of the cut as defined in swSurfaceCutFeatureError_e

## Return Value

Surface-cut feature

## Remarks

When there is ambiguity in the result of a cut, KeepPieceIndex is used to resolve which of the possible results is used. This can be set to -1 if there is no ambiguity; otherwise, it should be the index of the result, starting from 0 (up to one less than the possible number of outcomes).

## Availability

SOLIDWORKS 2013 SP1, Revision Number 21.1

## Examples

- [Insert Surface-cut Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Surface-cut_Feature_Example_CSharp.htm)
- [Insert Surface-cut Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Surface-cut_Feature_Example_VBNET.htm)
- [Insert Surface-cut Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Surface-cut_Feature_Example_VB.htm)

## See Also

- `ISurfaceCutFeatureData`
