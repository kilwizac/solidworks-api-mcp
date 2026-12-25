---
type: property
interface: IAnnotationView
member: AnnotationCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [dimensions, documents, ui]
readonly: true
---

# IAnnotationView.AnnotationCount

Gets the number of annotations in this annotation view.

## Signature

```csharp
System.Int32 AnnotationCount {get;}
```

## Return Value

Number of annotations

## Remarks

Call this method before calling IAnnotationView::IGetAnnotations to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Move Annotations to Notes Area Annotation View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_CSharp.htm)
- [Move Annotations to Notes Area Annotation View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_VBNET.htm)
- [Move Annotations to Notes Area Annotation View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_VB.htm)

## See Also

- `IAnnotationView.Annotations`
