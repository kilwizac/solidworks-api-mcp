---
type: method
interface: IDrawingDoc
member: SetupSheet5
returns: System.Boolean
docset: sldworksapi
deprecated: true
since_version: 2009 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.SetupSheet5

Obsolete. Superseded by IDrawingDoc::SetupSheet6.

## Signature

```csharp
System.Boolean SetupSheet5(System.String Name, System.Int32 PaperSize, System.Int32 TemplateIn, System.Double Scale1, System.Double Scale2, System.Boolean FirstAngle, System.String TemplateName, System.Double Width, System.Double Height, System.String PropertyViewName, System.Boolean RemoveModifiedNotes)
```

## Parameters

- `Name` (System.String): Name for the sheet
- `PaperSize` (System.Int32): Size of paper if using swDwgTemplateNone as defined in swDwgPaperSizes_e
- `TemplateIn` (System.Int32): Template as defined in swDwgTemplates_e
- `Scale1` (System.Double): Scale numerator
- `Scale2` (System.Double): Scale denominator
- `FirstAngle` (System.Boolean): True for first angle projection, false otherwise
- `TemplateName` (System.String): Name of custom template with full directory path if using swDwgTemplateCustom
- `Width` (System.Double): Paper width; valid only if TemplateIn is set to swDwgTemplates_e.swDwgTemplateNone or PaperSize is set to swDwgPaperSizes_e.swDwgPapersUserDefined
- `Height` (System.Double): Paper height if TemplateIn is set to swDwgTemplateNone or swDwgPapersUserDefined
- `PropertyViewName` (System.String): Name of view containing the model from which to get custom property values
- `RemoveModifiedNotes` (System.Boolean): True to delete modified notes, false to not

## Remarks

Call IModelDoc2::ForceRebuild3 after calling IDrawingDoc::SetupSheet5 to update any changes to first angle/third angle projections in the drawing views.

If you specify a different filename for TemplateName than what is currently being used by SOLIDWORKS, then SOLIDWORKS updates the sheet format.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `IDrawingDoc.ActivateSheet`
- `IDrawingDoc.EditSheet`
- `IDrawingDoc.GetEditSheet`
- `IDrawingDoc.GetSheetCount`
- `IDrawingDoc.GetSheetNames`
- `IDrawingDoc.IGetCurrentSheet`
- `IDrawingDoc.IGetSheetNames`
- `IDrawingDoc.IReorderSheets`
- `IDrawingDoc.NewSheet3`
- `IDrawingDoc.SheetNext`
- `IDrawingDoc.SheetPrevious`
- `IDrawingDoc.ReorderSheets`
- `ISheet`
