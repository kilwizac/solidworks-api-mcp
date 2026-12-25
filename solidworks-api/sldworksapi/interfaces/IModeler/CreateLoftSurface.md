---
type: method
interface: IModeler
member: CreateLoftSurface
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [documents]
---

# IModeler.CreateLoftSurface

Creates a loft surface.

## Signature

```csharp
System.Object CreateLoftSurface(System.Object CurveArray, System.Boolean BBlendClosed, System.Boolean BForceCubic, System.Object GuideCrvArray, System.Int32 StartMatchingType, System.Int32 EndMatchingType, System.Object NormalAtStartSection, System.Object NormalAtEndSection, System.Object StartMatchingFaceList, System.Object EndMatchingFaceList, System.Boolean DegeneratedStart, System.Boolean DegeneratedEnd, System.Object StartPointOfStartSection, System.Object StartPointOfEndSection, System.Int32 SectionIndexStart, System.Int32 SectionIndexEnd, System.Int32 GuideIndexStart, System.Int32 GuideIndexEnd)
```

## Parameters

- `CurveArray` (System.Object): Array of b-spline curves
- `BBlendClosed` (System.Boolean): True if blend closed, false if not
- `BForceCubic` (System.Boolean): True if force surface is cubic, false if not
- `GuideCrvArray` (System.Object): Array of guide curves
- `StartMatchingType` (System.Int32):

  Start matching type:
  - 0 = MATCH_NONE (default)
  - 1 = MATCH_NORMAL
  - 2 = MATCH_VECTOR
  - 3 = MATCH_ALL_FACES or MATCH_FACE_G1
  - 4 = MATCH_FACE_G2
- `EndMatchingType` (System.Int32):

  End matching type:
  - 0 = MATCH_NONE (default)
  - 1 = MATCH_NORMAL
  - 2 = MATCH_VECTOR
  - 3 = MATCH_ALL_FACES or MATCH_FACE_G1
  - 4 = MATCH_FACE_G2
- `NormalAtStartSection` (System.Object): Normal at start section when StartMatchingType is MATCH_NORMAL or MATCH_VECTOR; otherwise, can be Nothing
- `NormalAtEndSection` (System.Object): Normal at start section when EndMatchingType is MATCH_NORMAL or MATCH_VECTOR; otherwise, can be Nothing
- `StartMatchingFaceList` (System.Object): Array of matching faces at start section when startMatchingType is MATCH_ALL_FACES, MATCH_FACE_G1, or MATCH_FACE_G2; otherwise, can be Nothing
- `EndMatchingFaceList` (System.Object): Array of matching faces at end section when startMatchingType is MATCH_ALL_FACES, MATCH_FACE_G1, or MATCH_FACE_G2; otherwise, can be Nothing
- `DegeneratedStart` (System.Boolean): True to degenerate at start, false to not
- `DegeneratedEnd` (System.Boolean): True to degenerate at end, false to not
- `StartPointOfStartSection` (System.Object): Start point of start section
- `StartPointOfEndSection` (System.Object): Start point of end section
- `SectionIndexStart` (System.Int32): Index of start section; default is -1
- `SectionIndexEnd` (System.Int32): Index of end section; default is -1
- `GuideIndexStart` (System.Int32): Index of start guide curve; default is -1
- `GuideIndexEnd` (System.Int32): Index of end guide curve; default is -1

## Return Value

Newly created loft surface

## Availability

SOLIDWORKS 2006 FCS, Revision Numbers 14.0

## See Also

- `IModeler.CreateBsplineSurface`
- `IModeler.CreateCoonsBSurface`
- `IModeler.CreateCylindricalSurface2`
- `IModeler.CreateExtrusionSurface`
- `IModeler.CreateOffsetSurface`
- `IModeler.CreatePlanarSurface2`
- `IModeler.CreateRuledSurface`
- `IModeler.CreateSphericalSurface2`
- `IModeler.CreateSweptSurface`
- `IModeler.CreateToroidalSurface`
- `IModeler.ICreateBsplineSurface`
- `IModeler.ICreateConicalSurface2`
- `IModeler.ICreateCylindricalSurface2`
- `IModeler.ICreateExtrusionSurface`
- `IModeler.ICreateLoftSurface`
- `IModeler.ICreateOffsetSurface`
- `IModeler.ICreatePlanarSurface2`
- `IModeler.ICreateRuledSurface`
- `IModeler.ICreateSphericalSurface2`
- `IModeler.ICreateSweptSurface`
- `IModeler.ICreateToroidalSurface`
