---
type: method
interface: ICThread
member: GetAnnotation
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# ICThread.GetAnnotation

Gets the annotation for this cosmetic thread.

## Signature

```csharp
System.Object GetAnnotation()
```

## Return Value

Annotation

## Remarks

This method gets the owning IAnnotation object for this cosmetic thread. The IAnnotation object is a higher-level object that contains methods and propeties that apply to all types of annotations.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get Annotation Object (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_VB.htm)
- [Get Annotation Object (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_VBNET.htm)
- [Get Annotation Object (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_CSharp.htm)
- [Get Patterned Cosmetic Thread Annotations Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Patterned_Cosmetic_Thread_Annotations_Data_Example_CSharp.htm)
- [Get Patterned Cosmetic Thread Annotations Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Patterned_Cosmetic_Thread_Annotations_Data_Example_VBNET.htm)
- [Get Patterned Cosmetic Thread Annotations Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Patterned_Cosmetic_Thread_Annotations_Data_Example_VB.htm)

## See Also

- `IAnnotation.GetNext3`
- `IModelDocExtension.GetAnnotations`
- `IView.GetAnnotations`
- `IView.IGetAnnotations`
- `IView.GetFirstAnnotation3`
- `ICThread.IGetAnnotation`
