---
type: method
interface: IModelDoc2
member: GraphicsRedraw2
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GraphicsRedraw2

Obsolete. Superseded by IModelView::GraphicsRedraw and IModelView::IGraphicsRedraw.

## Signature

```csharp
void GraphicsRedraw2()
```

## Remarks

This method forces the display to be updated immediately when called.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Dynamic View Rotation (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Dynamic_View_Rotation_Example_CPlusPlus_COM.htm)
- [Insert Spline in Drawing (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Spline_in_Drawing_Example_CPlusPlus_COM.htm)
- [Autodimension a Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Autodimension_a_Sketch_Example_VB.htm)
- [Insert DXF File and Add Dimension (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_DXF_File_and_Add_Dimension_Example_VB.htm)
- [Redraw Graphics (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Redraw_Graphics_Example_VB.htm)

## See Also

- `IModelDoc2.WindowRedraw`
- `IModelView.DrawHighlightedItems`
- `IModelView.DrawTransparentFeatureTree`
- `IModelView.SuppressWaitCursorDuringRedraw`
