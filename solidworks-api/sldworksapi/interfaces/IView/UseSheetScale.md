---
type: property
interface: IView
member: UseSheetScale
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [drawings, ui]
readonly: false
---

# IView.UseSheetScale

Gets or sets whether the scale of the drawing view is the same as the scale of the drawing sheet on which this view is located.

## Signature

```csharp
System.Int32 UseSheetScale {get; set;}
```

## Return Value

1 if the view scale is the same as the sheet scale, 0 if the view scale is independent of the sheet scale

## Remarks

If the property is 0, then it is possible that the view scale is the same as the sheet scale.

Changing this property can cause changes to the graphics of the drawing. After making all of the view-related changes, call the IModelDoc2::EditRebuild3 method to regenerate the drawing to see these changes.

To set the drawing view's scale to be the same as the parent's drawing sheet's scale, use IView::UseParentScale.

## Examples

- [Set View Scale (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_View_Scale_Example_VB.htm)

## See Also

- `IView.ScaleRatio`
- `IView.ScaleDecimal`
- `IView.IScaleRatio`
