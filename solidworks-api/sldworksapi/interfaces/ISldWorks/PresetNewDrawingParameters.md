---
type: method
interface: ISldWorks
member: PresetNewDrawingParameters
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, documents, drawings, ui]
---

# ISldWorks.PresetNewDrawingParameters

Presets the drawing template and sheet size parameters to avoid showing the Sheet Format/Size dialog when creating a new drawing document in the user-interface.

## Signature

```csharp
System.Boolean PresetNewDrawingParameters(System.String DrawingTemplate, System.Boolean ShowTemplate, System.Double Width, System.Double Height)
```

## Parameters

- `DrawingTemplate` (System.String): Path and filename (.slddrt) of the drawing template to use
- `ShowTemplate` (System.Boolean):

  True to show the sheet format, false to not

  NOTE: Valid only for standard sheet sizes and when Width and Height are set to 0.
- `Width` (System.Double): Width of the drawing sheet
- `Height` (System.Double): Height of the drawing sheet

## Return Value

True if the specified drawing template and sheet size parameters are set, false if not

## Remarks

To show the Sheet Format/Size dialog the next time a new drawing document is opened (SOLIDWORKS default behavior), call ISldWorks::ResetPresetDrawingParameters after calling this method and opening a new drawing document.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Preset and Reset Template and Sheet Parameters for New Drawing Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Preset_and_Reset_Template_and_Sheet_Parameters_for_New_Drawing_Documents_Example_VB.htm)
