---
type: method
interface: IDrawingDoc
member: CreateSectionViewAt4
returns: View
docset: sldworksapi
deprecated: true
since_version: 2005 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateSectionViewAt4

Obsolete. Superseded by IDrawingDoc::CreateSectionViewAt5.

## Signature

```csharp
View CreateSectionViewAt4(System.Double X, System.Double Y, System.Double Z, System.String SectionLabel, System.Int32 Options, System.Object ExcludedComponents)
```

## Parameters

- `X` (System.Double): x position on the drawing sheet for the center of the section view
- `Y` (System.Double): y position on the drawing sheet for the center of the section view
- `Z` (System.Double): z position on the drawing sheet for the center of the section view
- `SectionLabel` (System.String): Letter for the label for the section view
- `Options` (System.Int32): Options that affect the section view as defined in swCreateSectionViewAtOptions_e
- `ExcludedComponents` (System.Object): Array of components to exclude from the section view

## Return Value

Pointer to the newly created IView object

## Remarks

Before calling this method, select the section line or the lines to use as a section line.

This method runs silently; the end-user is not prompted for a label.

Use IView::GetSection to get the IDrSection object, and use IDrSection::SetLabel2 to set the name for the label, which provides a warning if the name is a duplicate and the standard does not accept duplicate names.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IDrawingDoc.Create1stAngleViews2`
- `IDrawingDoc.Create3rdAngleViews2`
- `IDrawingDoc.CreateAuxiliaryViewAt2`
- `IDrawingDoc.CreateDetailViewAt3`
- `IDrawingDoc.CreateDrawViewFromModelView3`
- `IDrawingDoc.CreateFlatPatternViewFromModelView2`
- `IDrawingDoc.CreateSectionView`
- `IDrawingDoc.CreateUnfoldedViewAt3`
- `IDrawingDoc.CreateViewport3`
- `IDrawingDoc.ICreateAuxiliaryViewAt2`
- `IDrawingDoc.ICreateDetailViewAt3`
- `IDrawingDoc.ICreateSectionViewAt4`
