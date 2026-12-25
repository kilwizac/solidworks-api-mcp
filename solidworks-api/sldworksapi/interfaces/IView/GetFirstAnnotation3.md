---
type: method
interface: IView
member: GetFirstAnnotation3
returns: Annotation
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [dimensions, drawings, ui]
---

# IView.GetFirstAnnotation3

Gets the first annotation in this drawing view.

## Signature

```csharp
Annotation GetFirstAnnotation3()
```

## Return Value

First annotation in the drawing view

## Remarks

This method gets any display dimension, including suppressed, hidden, or dangling dimensions on the sheet and on the sheet format if it is visible. The sheet must be visible. See ISheet::SheetFormatVisible.

A dimension becomes suppressed or hidden when you specifically select a dimension and hide it or when you select a feature and say hide all dimensions. If you need to filter out these dimensions, you must use IAnnotation::Visible to check that status.

If the annotation is on a layer that is not shown, the annotation is still returned.

To get the next annotation, call IAnnotation::GetNext3.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## Examples

- [Get Display Dimensions, GTols, and Surface-finish Symbols (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Display_Dimensions,_Gtols,_and_Surface-Finish_Symbols_Example_VB.htm)
- [Get Entities Attached to Cosmetic Thread (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Entities_Attached_To_Cosmetic_Thread_Example_VB.htm)
- [Show Dimensions in Drawing Sheet (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Show_Dimensions_in_Drawing_Sheet_Example_VB.htm)

## See Also

- `IView.GetAnnotations`
- `IView.IGetAnnotations`
- `IView.GetAnnotationCount`
- `IAnnotation.GetNext3`
- `IView.GetAnnotationsByType`
