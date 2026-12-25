---
type: enum
name: swUserPreferenceTextFormat_e
docset: swconst
member_count: 49
categories: [constants]
---

# swUserPreferenceTextFormat_e

User-preference enumerators for system options and document properties.

## Values

| Member | Value | Description |
|---|---|---|
| `swDetailingAnnotationTextFormat` |  | See "Document Properties > Annotations". |
| `swDetailingAuxView_DelimiterTextFormat` |  | See "Document Properties > Views > Auxiliary". |
| `swDetailingAuxView_LabelTextFormat` |  | See "Document Properties > Views > Auxiliary". |
| `swDetailingAuxView_NameTextFormat` |  | See "Document Properties > Views > Auxiliary". |
| `swDetailingAuxView_RotationTextFormat` |  | See "Document Properties > Views > Auxiliary". |
| `swDetailingAuxView_ScaleTextFormat` |  | See "Document Properties > Views > Auxiliary". |
| `swDetailingBalloonTextFormat` |  | See "Document Properties > Annotations > Balloons". |
| `swDetailingBendTextFormat` |  | See "Document Properties > Tables > Bend". |
| `swDetailingBillOfMaterialTextFormat` |  | See "Document Properties > Tables > Bill Of Materials". |
| `swDetailingDatumTextFormat` |  | See "Document Properties > Annotations > Datums". |
| `swDetailingDetailLabelTextFormat` |  | See System Options and Document Properties. |
| `swDetailingDetailTextFormat` |  | See "Document Properties > Views > Detail". |
| `swDetailingDetailView_DelimiterTextFormat` |  | See "Document Properties > Views > Detail". |
| `swDetailingDetailView_LabelTextFormat` |  | See "Document Properties > Views > Detail". |
| `swDetailingDetailView_NameTextFormat` |  | See "Document Properties > Views > Detail". |
| `swDetailingDetailView_ScaleTextFormat` |  | See "Document Properties > Views > Detail". |
| `swDetailingDimensionTextFormat` |  | See "Document Properties > Dimensions > Angle", "Document Properties > Dimensions > Angular Running", "Document Properties > Dimensions > Arc Length" and 7 more. |
| `swDetailingFamilyTableTextFormat` |  | See System Options and Document Properties. |
| `swDetailingGeneralTableTextFormat` |  | See "Document Properties > Tables > General". |
| `swDetailingGeometricToleranceTextFormat` |  | See "Document Properties > Annotations > Geometric Tolerances". |
| `swDetailingHoleTableTextFormat` |  | See "Document Properties > Tables > Hole". |
| `swDetailingLocationLabelTextFormat` |  | See "Document Properties > Annotations > Location Label". |
| `swDetailingMiscView_DelimiterTextFormat` |  | See "Document Properties > Views > Other". |
| `swDetailingMiscView_NameTextFormat` |  | See "Document Properties > Views > Other". |
| `swDetailingMiscView_ScaleTextFormat` |  | See "Document Properties > Views > Other". |
| `swDetailingNoteTextFormat` |  | See "Document Properties > Annotations > Notes". |
| `swDetailingOrthoView_DelimiterTextFormat` |  | See "Document Properties > Views > Orthographic". |
| `swDetailingOrthoView_NameTextFormat` |  | See "Document Properties > Views > Orthographic". |
| `swDetailingOrthoView_ScaleTextFormat` |  | See "Document Properties > Views > Orthographic". |
| `swDetailingPunchTextFormat` |  | See "Document Properties > Tables > Punch". |
| `swDetailingRevisionTableTextFormat` |  | See "Document Properties > Tables > Revision". |
| `swDetailingSectionLabelDelimiterTextFormat` |  | See "Document Properties > Views > Section". |
| `swDetailingSectionLabelLabelTextFormat` |  | See "Document Properties > Views > Section". |
| `swDetailingSectionLabelNameTextFormat` |  | See "Document Properties > Views > Section". |
| `swDetailingSectionLabelScaleTextFormat` |  | See "Document Properties > Views > Section". |
| `swDetailingSectionLabelTextFormat` |  | See System Options and Document Properties. |
| `swDetailingSectionTextFormat` |  | See "Document Properties > Views > Section". |
| `swDetailingSectionView_RotationTextFormat` |  | See "Document Properties > Views > Section". |
| `swDetailingSurfaceFinishTextFormat` |  | See "Document Properties > Annotations > Surface Finishes". |
| `swDetailingTableTextFormat` |  | See "Document Properties > Tables". |
| `swDetailingTitleBlockTableTextFormat` |  | See "Document Properties > Tables > Title Block". |
| `swDetailingViewArrowTextFormat` |  | See "Document Properties > Views > Auxiliary". |
| `swDetailingViewTextFormat` |  | See "Document Properties > Views". |
| `swDetailingWeldSymbolTextFormat` |  | See "Document Properties > Annotations > Weld Symbols", "Document Properties > Tables > Weld". |
| `swDetailingWeldSymbolTextRootInsideFont` |  | See "Document Properties > Annotations > Weld Symbols". |
| `swPointAxisCoordSystemLabelFontTextFormat` |  | See "Document Properties > Detailing". |
| `swPointAxisCoordSystemNameFontTextFormat` |  | See "Document Properties > Detailing". |
| `swSheetMetalBendNotesTextFormat` |  | See "Document Properties > Sheet Metal". |
| `swSheetMetalMBDTextFormat` |  | See "Document Properties > Sheet Metal MBD". |

## Remarks

Use these user-preference enumerations with IModelDocExtension::GetUserPreferenceTextFormat and IModelDocExtension::SetUserPreferenceTextFormat to get and set detailing text formats at the document level.

## See Also

- `swUserPreferenceDoubleValue_e`
- `swUserPreferenceIntegerValue_e`
- `swUserPreferenceStringListValue_e`
- `swUserPreferenceStringValue_e`
- `swUserPreferenceToggle_e`
