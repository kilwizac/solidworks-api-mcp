---
type: property
interface: IView
member: Position
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, ui]
readonly: false
---

# IView.Position

Gets or sets the X and Y location of the model view's geometric center, relative to the drawing sheet origin.

## Signature

```csharp
System.Object Position {get; set;}
```

## Return Value

Array of 2 doubles (see Remarks)

## Remarks

Any view alignments that might affect this view are handled the same way as if you were using the SOLIDWORKS Design user interface to draw the view to move it. If it is aligned with another view, it will only be allowed to move along the alignment vector. If it has child views that are aligned with it, those views will also be moved along with this view.

Changing this property can cause changes to the graphics of the drawing. After making all the view-related changes, call IModelDoc2::EditRebuild3 to regenerate the drawing to see these changes.

To move a drawing view independently of its child views, use IView::SetViewPosition.

## Examples

- [Insert and Position DXF File in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_and_Position_DXF_File_in_Drawing_Example_VB.htm)
- [Reposition Drawing Views to Avoid Overlap (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Reposition_Drawing_Views_to_Avoid_Overlap_Example_VB.htm)
- [Get View Bounding Box and Position (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_View_Bounding_Box_and_Position_Example_CSharp.htm)
- [Get View Bounding Box and Position (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_View_Bounding_Box_and_Position_Example_VBNET.htm)
- [Get View Bounding Box and Position (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_View_Bounding_Box_and_Position_Example_VB.htm)

## See Also

- `IView.IPosition`
- `IView.ModelToViewTransform`
- `IView.SetXform`
- `IView.ISetXform`
- `IView.IGetXform`
- `IView.IGetViewXform`
- `IView.GetXform`
- `IView.GetViewXform`
- `IView.PositionLocked`
