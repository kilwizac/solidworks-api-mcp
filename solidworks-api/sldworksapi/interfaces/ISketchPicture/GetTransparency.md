---
type: method
interface: ISketchPicture
member: GetTransparency
returns: void
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [features, sketches]
---

# ISketchPicture.GetTransparency

Gets transparency parameters for this picture.

## Signature

```csharp
void GetTransparency(ref System.Int32 Style, ref System.Double Transparency, ref System.Int32 MatchingColor, ref System.Double MatchingTolerance)
```

The help page gives `MatchingColor`, `MatchingTolerance`, `Style` and `Transparency` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Style` (System.Int32): Style as defined by swSketchPictureTransparencyStyle_e
- `Transparency` (System.Double):

  - 0 = opaque
  - 1 = transparent

  describing the relative transparency depending on the value of Style
- `MatchingColor` (System.Int32): RGB color used as the transparent color when Style is swSketchPictureTransparencyUserDefined
- `MatchingTolerance` (System.Double):

  - 0 = exact match
  - 1 = less exact match

  indicating how closely MatchingColor must be to be considered a transparent color when Style is swSketchPictureTransparencyUserDefined

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0
