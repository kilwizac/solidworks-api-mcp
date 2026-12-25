---
type: method
interface: IAnnotationView
member: Show
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [dimensions, documents, ui]
---

# IAnnotationView.Show

Shows the annotations in an annotation view that is not activated.

## Signature

```csharp
System.Boolean Show()
```

## Return Value

True if the annotations in an annotation view that is not activated are shown (see Remarks)

## Remarks

This method returns false if the annotation view is activated.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Move Annotations to Notes Area Annotation View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_CSharp.htm)
- [Move Annotations to Notes Area Annotation View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_VBNET.htm)
- [Move Annotations to Notes Area Annotation View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_VB.htm)

## See Also

- `IAnnotationView.Hide`
- `IAnnotationView.IsShown`
- `IAnnotationView.Activate`
- `IAnnotationView.ActivateAndReorient`
- `IAnnotation.CanShowInAnnotationView`
- `IAnnotation.CanShowInMultipleAnnotationViews`
