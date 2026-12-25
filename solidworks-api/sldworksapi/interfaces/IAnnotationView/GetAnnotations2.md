---
type: method
interface: IAnnotationView
member: GetAnnotations2
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP1
categories: [dimensions, documents, ui]
---

# IAnnotationView.GetAnnotations2

Gets the annotations in this annotation view.

## Signature

```csharp
System.Object GetAnnotations2(System.Boolean DimXpertOnly, System.Boolean UnassignedInPlane)
```

## Parameters

- `DimXpertOnly` (System.Boolean): True to get only DimXpert annotations, false to get all annotations
- `UnassignedInPlane` (System.Boolean): True to get annotations on all planes, including annotations on unassigned planes; false to get annotations on all planes, except annotations on unassigned planes

## Return Value

Annotations

## Availability

SOLIDWORKS 2015 SP1, Revision number 23.1

## Examples

- [Move Annotations to Notes Area Annotation View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_CSharp.htm)
- [Move Annotations to Notes Area Annotation View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_VBNET.htm)
- [Move Annotations to Notes Area Annotation View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_VB.htm)

## See Also

- `IAnnotationView.AnnotationCount`
