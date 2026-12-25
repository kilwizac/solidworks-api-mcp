---
type: enum
name: swUserPreferenceOption_e
docset: swconst
member_count: 35
categories: [constants]
---

# swUserPreferenceOption_e

User-preference enumerators for customizing document-level annotation, dimension, table, and view-label drafting standards.

## Values

| Member | Value | Description |
|---|---|---|
| `swDetailingAngleDimension` |  | See "Document Properties > Dimensions > Angle". |
| `swDetailingAngularRunningDimension` |  | See "Document Properties > Dimensions > Angular Running". |
| `swDetailingAnnotation` |  | See "Document Properties > Annotations". |
| `swDetailingArcLengthDimension` |  | See "Document Properties > Dimensions > Arc Length". |
| `swDetailingAuxiliaryView` |  | See "Document Properties > Views > Auxiliary". |
| `swDetailingBalloon` |  | See "Document Properties > Annotations > Balloons". |
| `swDetailingBendTable` |  | See "Document Properties > Tables > Bend". |
| `swDetailingBillOfMaterial` |  | See "Document Properties > Tables > Bill Of Materials". |
| `swDetailingChamferDimension` |  | See "Document Properties > Dimensions > Chamfer". |
| `swDetailingDatum` |  | See "Document Properties > Annotations > Datums". |
| `swDetailingDetailView` |  | See "Document Properties > Views > Detail". |
| `swDetailingDiameterDimension` |  | See "Document Properties > Dimensions > Diameter". |
| `swDetailingDimension` |  | See "Document Properties > Dimensions". |
| `swDetailingDrawingView` |  | See System Options and Document Properties. |
| `swDetailingFamilyTable` |  | See System Options and Document Properties. |
| `swDetailingGeneralTable` |  | See "Document Properties > Tables > General". |
| `swDetailingGeometricTolerance` |  | See "Document Properties > Annotations > Geometric Tolerances". |
| `swDetailingHoleDimension` |  | See "Document Properties > Dimensions > Hole Callout". |
| `swDetailingHoleTable` |  | See "Document Properties > Tables > Hole", "Document Properties > Tables > Punch". |
| `swDetailingLinearDimension` |  | See "Document Properties > Dimensions > Linear". |
| `swDetailingLocationLabel` |  | See "Document Properties > Annotations > Location Label". |
| `swDetailingMiscView` |  | See "Document Properties > Views > Other". |
| `swDetailingNoOptionSpecified` |  | See "Document Properties > Annotations > Datums", "Document Properties > Annotations > Geometric Tolerances", "Document Properties > Annotations > Notes" and 55 more. |
| `swDetailingNote` |  | See "Document Properties > Annotations > Notes". |
| `swDetailingOrdinateDimension` |  | See "Document Properties > Dimensions > Ordinate". |
| `swDetailingOrthoView` |  | See "Document Properties > Views > Orthographic". |
| `swDetailingPunchTable` |  | See "Document Properties > Tables > Punch". |
| `swDetailingRadiusDimension` |  | See "Document Properties > Dimensions > Radius". |
| `swDetailingRevisionCloud` |  | See "Document Properties > Annotations > Revision Clouds". |
| `swDetailingRevisionTable` |  | See "Document Properties > Tables > Revision". |
| `swDetailingSectionView` |  | See "Document Properties > Views > Orthographic", "Document Properties > Views > Other", "Document Properties > Views > Section". |
| `swDetailingSurfaceFinishSymbol` |  | See "Document Properties > Annotations > Surface Finishes". |
| `swDetailingTableAnnotation` |  | See System Options and Document Properties. |
| `swDetailingWeldSymbol` |  | See "Document Properties > Annotations > Weld Symbols". |
| `swDetailingWeldTable` |  | See "Document Properties > Tables > Weld". |

## Remarks

Use with:
- IModelDocExtension::GetUserPreferenceDouble and IModelDocExtension::SetUserPreferenceDouble
- IModelDocExtension::GetUserPreferenceInteger and IModelDocExtension::SetUserPreferenceInteger
- IModelDocExtension::GetUserPreferenceString and IModelDocExtension::SetUserPreferenceString
- IModelDocExtension::GetUserPreferenceTextFormat and IModelDocExtension::SetUserPreferenceTextFormat
- IModelDocExtension::GetUserPreferenceToggle and IModelDocExtension::SetUserPreferenceToggle
