---
type: method
interface: IDrawingDoc
member: CreateRelativeView
returns: View
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [core, drawings, ui]
---

# IDrawingDoc.CreateRelativeView

Creates a relative drawing view.

## Signature

```csharp
View CreateRelativeView(System.String ModelName, System.Double XPos, System.Double YPos, System.Int32 ViewDirFront, System.Int32 ViewDirRight)
```

## Parameters

- `ModelName` (System.String): Path and filename of the model for which to create a relative drawing view
- `XPos` (System.Double): x coordinate where to create the relative drawing view
- `YPos` (System.Double): y coordinate where to create a relative drawing view
- `ViewDirFront` (System.Int32): Orientation as defined by swRelativeViewCreationDirection_e
- `ViewDirRight` (System.Int32): Orientation as defined by swRelativeViewCreationDirection_e

## Return Value

View

## Remarks

Select:
- the first orientation component using selection mark 1.
- the second orientation component using selection mark 2.

For multi-body parts only, select bodies to be shown in the created view using selection mark 4.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Create Relative Drawing View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Relative_Drawing_View_Example_CSharp.htm)
- [Create Relative Drawing View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Relative_Drawing_View_Example_VBNET.htm)
- [Create Relative Drawing View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Relative_Drawing_View_Example_VB.htm)

## See Also

- `IDrawingDoc.CreateDrawViewFromModelView3`
- `IDrawingDoc.CreateSectionViewAt4`
- `IDrawingDoc.CreateAuxiliaryViewAt2`
- `IDrawingDoc.CreateDetailViewAt3`
- `IDrawingDoc.Create1stAngleViews2`
- `IDrawingDoc.Create3rdAngleViews2`
- `IDrawingDoc.ICreateAuxiliaryViewAt2`
- `IDrawingDoc.ICreateDetailViewAt3`
- `IDrawingDoc.ICreateSectionViewAt4`
- `IDrawingDoc.CreateViewport3`
