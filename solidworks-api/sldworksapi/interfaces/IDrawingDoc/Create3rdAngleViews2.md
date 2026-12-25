---
type: method
interface: IDrawingDoc
member: Create3rdAngleViews2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 1999 SP1
categories: [core, drawings, ui]
---

# IDrawingDoc.Create3rdAngleViews2

Creates standard three orthographic views (third angle projection) for the specified model.

## Signature

```csharp
System.Boolean Create3rdAngleViews2(System.String ModelName)
```

## Parameters

- `ModelName` (System.String): Name of the document from which to create views

## Return Value

True if successful, false if not

## Remarks

The views honor the automatic scaling behavior as specified in the document setting.

## Availability

SOLIDWORKS 99 SP01, datecode 1999229

## Examples

- [Access Assembly (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Assembly_Example_CPlusPlus_COM.htm)
- [Dimension Edge in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Dimension_Edge_in_Drawing_Example_VB.htm)
- [Select Entity in Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_Entity_in_Drawing_View_Example_VB.htm)
- [Get Annotations Arrays (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_CSharp.htm)
- [Get Annotations Arrays (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Arrays_Example_VBNET.htm)
- [Get Annotations Arrays (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotations_Array_Example_VB.htm)

## See Also

- `IDrawingDoc.CreateDrawViewFromModelView2`
- `IDrawingDoc.CreateSectionViewAt4`
- `IDrawingDoc.CreateViewport3`
- `IDrawingDoc.ICreateAuxiliaryViewAt2`
- `IDrawingDoc.ICreateDetailViewAt3`
- `IDrawingDoc.ICreateSectionViewAt4`
- `IDrawingDoc.Create1stAngleViews2`
- `IDrawingDoc.CreateDetailViewAt3`
- `IDrawingDoc.CreateDrawViewFromModelView3`
- `IDrawingDoc.CreateFlatPatternViewFromModelView2`
- `IDrawingDoc.CreateSectionView`
- `IDrawingDoc.CreateRelativeView`
- `IDrawingDoc.CreateUnfoldedViewAt3`
- `IDrawingDoc.CreateAuxiliaryViewAt2`
