---
type: method
interface: IDrawingDoc
member: NewSheet4
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.NewSheet4

Creates a new drawing sheet in this drawing document.

## Signature

```csharp
System.Boolean NewSheet4(System.String Name, System.Int32 PaperSize, System.Int32 TemplateIn, System.Double Scale1, System.Double Scale2, System.Boolean FirstAngle, System.String TemplateName, System.Double Width, System.Double Height, System.String PropertyViewName, System.Double ZoneLeftMargin, System.Double ZoneRightMargin, System.Double ZoneTopMargin, System.Double ZoneBottomMargin, System.Int32 ZoneRow, System.Int32 ZoneCol)
```

## Parameters

- `Name` (System.String): Name to be given to the new drawing sheet
- `PaperSize` (System.Int32): Size of paper as defined in swDwgPaperSizes_e; valid only if TemplateIn is swDwgTemplates_e.swDwgTemplateNone
- `TemplateIn` (System.Int32): Template as defined in swDwgTemplates_e
- `Scale1` (System.Double): Scale numerator
- `Scale2` (System.Double): Scale denominator
- `FirstAngle` (System.Boolean): True for first angle projection, false for third angle projection
- `TemplateName` (System.String): Name of custom template with full directory path; valid only if TemplateIn is set to swDwgTemplates_e.swDwgTemplateCustom
- `Width` (System.Double): Paper width; valid only if TemplateIn is set to swDwgTemplates_e.swDwgTemplateNone or PaperSize is set to swDwgPaperSizes_e.swDwgPapersUserDefined
- `Height` (System.Double): Paper height; valid only if TemplateIn is set to swDwgTemplates_e.swDwgTemplateNone or PaperSize is set to swDwgPaperSizes_e.swDwgPapersUserDefined
- `PropertyViewName` (System.String): Name of view containing the model from which to get custom property values
- `ZoneLeftMargin` (System.Double): Zone area left margin; distance from drawing sheet's left edge
- `ZoneRightMargin` (System.Double): Zone area right margin; distance from drawing sheet's right edge
- `ZoneTopMargin` (System.Double): Zone area top margin; distance from drawing sheet's top edge
- `ZoneBottomMargin` (System.Double): Zone area bottom margin; distance from drawing sheet's bottom edge
- `ZoneRow` (System.Int32): Number of zone rows in the zone area of this sheet (see Remarks)
- `ZoneCol` (System.Int32): Number of zone columns in the zone area of this sheet (see Remarks)

## Return Value

True if drawing sheet creation was successful, false if not

## Remarks

The drawing sheet can be created with zones that annotations in other views can reference. Each zone is referenced by an alphanumeric label that is defined using the Zone Editor. See the SOLIDWORKS Help for more information about drawing sheet zones.

(ZoneRow x ZoneCol) is the total number of zones in the zone area of this drawing sheet. The zone area is specified by ZoneLeftMargin, ZoneRightMargin, ZoneTopMargin, and ZoneBottomMargin.

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Create Drawing Sheet Zones (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Drawing_Sheet_Zones_Example_VB.htm)
- [Create Drawing Sheet Zones (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Drawing_Sheet_Zones_Example_VBNET.htm)
- [Create Drawing Sheet Zones (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Drawing_Sheet_Zones_Example_CSharp.htm)

## See Also

- `IDrawingDoc.ActivateSheet`
- `IDrawingDoc.EditSheet`
- `IDrawingDoc.GetCurrentSheet`
- `IDrawingDoc.GetSheetCount`
- `IDrawingDoc.GetSheetNames`
- `IDrawingDoc.ReorderSheets`
- `IDrawingDoc.SetupSheet6`
- `IDrawingDoc.SheetNext`
- `IDrawingDoc.SheetPrevious`
- `ISheet`
- `IDrawingDoc.PasteSheet`
- `ISheet.GetDrawingZone`
