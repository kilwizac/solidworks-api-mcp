---
type: property
interface: IModelDocExtension
member: AnnotationViewCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2008 SP0
categories: [core, dimensions, ui]
readonly: true
---

# IModelDocExtension.AnnotationViewCount

Gets the number of annotation views in this part or assembly document.

## Signature

```csharp
System.Int32 AnnotationViewCount {get;}
```

## Return Value

Number of annotation views in this model document

## Remarks

Call this method before calling IModelDocExtension::IGetAnnotationViews to get the size of the array for that method.

## Availability

SOLIDWORKS 2008 FCS, Revision Number 16.0

## Examples

- [Move Annotations to Notes Area Annotation View (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_CSharp.htm)
- [Move Annotations to Notes Area Annotation View (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_VBNET.htm)
- [Move Annotations to Notes Area Annotation View (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Move_Annotations_to_First_Annotation_View_Example_VB.htm)

## See Also

- `IModelDocExtension.IGetAnnotationViews`
- `IModelDocExtension.AnnotationViews`
