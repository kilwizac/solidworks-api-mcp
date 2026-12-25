---
type: property
interface: IView
member: UseParentScale
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP5
categories: [drawings, ui]
readonly: false
---

# IView.UseParentScale

Gets or sets the drawing view's scale to match the parent drawing view's scale.

## Signature

```csharp
System.Boolean UseParentScale {get; set;}
```

## Return Value

True if the drawing view's scale is set to be the same as the parent's drawing view scale, false if the drawing view scale is independent of the parent's drawing view scale

## Remarks

Changing this property can cause changes to the graphics of the drawing. After making all of the view-related changes, call the IModelDoc2::EditRebuild3 method to regenerate the drawing to see these changes.

To set the drawing view's scale to be the same as the drawing sheet's scale, use IView::UseSheetScale.

## Availability

SOLIDWORKS 2004 SP5, Revision Number 12.5

## Examples

- [Set View Scale Opposite Parent View Scale (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_View_Scale_Opposite_Parent_View_Scale_Example_VB.htm)

## See Also

- `IView.IScaleRatio`
- `IView.ScaleRatio`
- `IView.ScaleDecimal`
