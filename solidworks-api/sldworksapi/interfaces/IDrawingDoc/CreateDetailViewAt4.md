---
type: method
interface: IDrawingDoc
member: CreateDetailViewAt4
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2017 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateDetailViewAt4

Creates a detail view in a drawing document.

## Signature

```csharp
System.Object CreateDetailViewAt4(System.Double X, System.Double Y, System.Double Z, System.Int32 Style, System.Double Scale1, System.Double Scale2, System.String LabelIn, System.Int32 Showtype, System.Boolean FullOutline, System.Boolean JaggedOutline, System.Boolean NoOutline, System.Int32 ShapeIntensity)
```

## Parameters

- `X` (System.Double): X position for the detail view
- `Y` (System.Double): Y position for the detail view
- `Z` (System.Double): Z position for the detail view
- `Style` (System.Int32): Style for the detail view as defined in swDetViewStyle_e
- `Scale1` (System.Double): Scale numerator
- `Scale2` (System.Double): Scale denominator
- `LabelIn` (System.String): Detail view label
- `Showtype` (System.Int32): Type of sketch for the detail view as defined in swDetCircleShowType_e
- `FullOutline` (System.Boolean): True to show a full outline, false to not; valid only if NoOutline is false
- `JaggedOutline` (System.Boolean): True to show a jagged outline, false to not; only valid if NoOutline is false
- `NoOutline` (System.Boolean): True to not show an outline, false to show an outline
- `ShapeIntensity` (System.Int32): Intensity of jagged outline; valid range is 1 (most) to 5 (least) and only valid if JaggedOutline is true and NoOutline is false

## Return Value

Detail view

## Availability

SOLIDWORKS 2017 FCS, Revision Number 25.0

## Examples

- [Create Detail Circle and Detail View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_CSharp.htm)
- [Create Detail Circle and Detail View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_VBNET.htm)
- [Create Detail Circle and Detail View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Detail_Circle_and_Detail_View_Example_VB.htm)

## See Also

- `IDrawingDoc.CreateViewport3`
- `IDrawingDoc.Create1stAngleViews2`
- `IDrawingDoc.Create3rdAngleViews2`
- `IDrawingDoc.CreateAuxiliaryViewAt2`
- `IDrawingDoc.CreateDrawViewFromModelView3`
- `IDrawingDoc.CreateUnfoldedViewAt3`
- `IDrawingDoc.CreateSectionViewAt5`
