---
type: method
interface: IDrawingDoc
member: CreateDetailViewAt3
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2001 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateDetailViewAt3

Obsolete. Superseded by IDrawingDoc::CreateDetailViewAt4.

## Signature

```csharp
System.Object CreateDetailViewAt3(System.Double X, System.Double Y, System.Double Z, System.Int32 Style, System.Double Scale1, System.Double Scale2, System.String LabelIn, System.Int32 Showtype, System.Boolean FullOutline)
```

## Parameters

- `X` (System.Double): X position for the detail view
- `Y` (System.Double): Y position for the detail view
- `Z` (System.Double): Z position for the detail view
- `Style` (System.Int32): Style for the detail view as defined in swDetViewStyle_e
- `Scale1` (System.Double): Scale numerator
- `Scale2` (System.Double): Scale denominator
- `LabelIn` (System.String): String for the detail view label
- `Showtype` (System.Int32): Type of sketch profile for the detail view as defined in swDetCircleShowType_e
- `FullOutline` (System.Boolean): True shows the full outline of the detail view, false does not

## Return Value

Detail view

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## See Also

- `IDrawingDoc.ICreateDetailViewAt3`
- `IDrawingDoc.CreateViewport3`
- `IDrawingDoc.Create1stAngleViews2`
- `IDrawingDoc.Create3rdAngleViews2`
- `IDrawingDoc.CreateAuxiliaryViewAt2`
- `IDrawingDoc.CreateDrawViewFromModelView3`
- `IDrawingDoc.CreateUnfoldedViewAt3`
- `IDrawingDoc.ICreateAuxiliaryViewAt2`
- `IDrawingDoc.ICreateSectionViewAt4`
