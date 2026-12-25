---
type: method
interface: INote
member: GetAnnotation
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 1999
categories: [dimensions]
---

# INote.GetAnnotation

Gets the annotation for this specific note.

## Signature

```csharp
System.Object GetAnnotation()
```

## Return Value

Annotation

## Remarks

This method obtains the owning IAnnotation object for this INote object. The IAnnotation object is a higher-level object that contains methods that are general to all types of annotations.

## Availability

SOLIDWORKS 99, datecode 1999207

## Examples

- [Get All Notes in Drawing Template (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_All_Notes_in_Drawing_Template_Example_VB.htm)
- [Insert Note (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_a_Note_Example_VB.htm)
- [Insert Autoballoons (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Autoballoons_Example_VB_AutoBalloon2_VB.htm)
- [Set BOM Balloon Text (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Set_BOM_Balloon_Example_VB.htm)
- [Get Annotation Object (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_VB.htm)
- [Get Annotation Object (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_VBNET.htm)
- [Get Annotation Object (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_CSharp.htm)

## See Also

- `INote.IGetAnnotation`
