---
type: enum
name: swPropSheetType_e
docset: swconst
member_count: 7
categories: [constants]
---

# swPropSheetType_e

Property sheet types.

## Values

| Member | Value | Description |
|---|---|---|
| `swPropSheetAmbientLight` | 3 | Property sheet ambient light |
| `swPropSheetDirectionalLight` | 4 | Property sheet directional light |
| `swPropSheetLighting` | 1 | Property sheet lighting |
| `swPropSheetNotValid` | 0 | Invalid property sheet |
| `swPropSheetPositionLight` | 5 | Property sheet position light |
| `swPropSheetSpotLight` | 6 | Property sheet spot light |
| `swPropSheetToolsOptions` | 2 | Property sheet tools options |

## Remarks

This enumerator specifies possible values for the types of ISWPropertySheets exported by SOLIDWORKS when a SldWorks notification of type swAppPropertySheetCreateNotify is sent.

An example of a property sheet is the dialog that is displayed when you click Tools, Options. This dialog consists of a base property sheet and property pages stacked on top of it. To display a specific property page, click its tab.
