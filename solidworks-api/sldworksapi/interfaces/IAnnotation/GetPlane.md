---
type: method
interface: IAnnotation
member: GetPlane
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2015 SP0
categories: [dimensions]
---

# IAnnotation.GetPlane

Gets the rotation matrix of the annotation relative to the X-Y plane of the model.

## Signature

```csharp
System.Object GetPlane()
```

## Return Value

Array of 9 doubles of the rotation matrix of the annotation relative to the X-Y plane of the model

## Availability

SOLIDWORKS 2015 FCS, Revision Number 23.0

## Examples

- [Move Annotations to Notes Area Annotation View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_CSharp.htm)
- [Move Annotations to Notes Area Annotation View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_VBNET.htm)
- [Move Annotations to Notes Area Annotation View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_VB.htm)

## See Also

- `IAnnotationView.GetViewRotation`
- `IAnnotationView.IGetViewRotation`
- `IDisplayData.GetTextPlaneAtIndex`
