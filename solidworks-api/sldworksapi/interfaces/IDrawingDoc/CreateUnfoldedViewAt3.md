---
type: method
interface: IDrawingDoc
member: CreateUnfoldedViewAt3
returns: View
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateUnfoldedViewAt3

Creates an unfolded drawing view from the selected drawing view and places it in the drawing at the specified location.

## Signature

```csharp
View CreateUnfoldedViewAt3(System.Double X, System.Double Y, System.Double Z, System.Boolean NotAligned)
```

## Parameters

- `X` (System.Double): x position in the drawing sheet space for the center of the drawing view
- `Y` (System.Double): y position in the drawing sheet space for the center of the drawing view
- `Z` (System.Double): z position in the drawing sheet space for the center of the drawing view
- `NotAligned` (System.Boolean): True if you want to break the alignment with the parent view, false if you want to keep the view aligned with the parent view

## Return Value

Pointer to the newly created IView object

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Create Unfolded View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Unfolded_View_Example_VB.htm)
- [Create Unfolded View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Unfolded_View_Example_VBNET.htm)
- [Create Unfolded View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Unfolded_View_Example_CSharp.htm)

## See Also

- `IDrawingDoc.Create1stAngleViews2`
- `IDrawingDoc.Create3rdAngleViews2`
- `IDrawingDoc.CreateAuxiliaryViewAt2`
- `IDrawingDoc.CreateDetailViewAt3`
- `IDrawingDoc.CreateDrawViewFromModelView3`
- `IDrawingDoc.CreateFlatPatternViewFromModelView2`
- `IDrawingDoc.CreateRelativeView`
- `IDrawingDoc.CreateSectionView`
- `IDrawingDoc.CreateSectionViewAt4`
- `IDrawingDoc.CreateViewport3`
- `IDrawingDoc.ICreateAuxiliaryViewAt2`
- `IDrawingDoc.ICreateDetailViewAt3`
- `IDrawingDoc.ICreateSectionViewAt4`
