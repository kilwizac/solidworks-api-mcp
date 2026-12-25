---
type: property
interface: IAnnotationView
member: UnassignedView
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [dimensions, documents, ui]
readonly: true
---

# IAnnotationView.UnassignedView

Gets whether this annotation view is assigned to a 3D View.

## Signature

```csharp
System.Boolean UnassignedView {get;}
```

## Return Value

True if this annotation view is not assigned to a 3D View, false if it is

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Move Annotations to Notes Area Annotation View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_CSharp.htm)
- [Move Annotations to Notes Area Annotation View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_VBNET.htm)
- [Move Annotations to Notes Area Annotation View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_VB.htm)

## See Also

- `IView3D`
- `IAnnotationView.FlatPatternView`
