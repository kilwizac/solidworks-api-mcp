---
type: method
interface: ICenterMark
member: GetAnnotation
returns: Annotation
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [dimensions]
---

# ICenterMark.GetAnnotation

Gets the annotation for this center mark.

## Signature

```csharp
Annotation GetAnnotation()
```

## Return Value

Annotation object

## Remarks

This method returns null or nothing for center marks created as features (earlier style of center marks). See ICenterMark for details about the old and new style center marks. See SOLIDWORKS Help for details about center marks.

For example, if ISelectionMgr::GetSelectedObjectType3 equals swSelCENTERMARKS, then ICenterMark::GetAnnotation equals null or nothing. But, if ISelectionMgr::GetSelectedObjectType3 equals swSelCENTERMARKSYMS, then ICenterMark::GetAnnotation points to the IAnnotation object.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Annotation Object (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_VB.htm)
- [Get Annotation Object (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_VBNET.htm)
- [Get Annotation Object (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Annotation_Object_Example_CSharp.htm)
- [Select All Center Marks (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Center_Marks_Example_CSharp.htm)
- [Select All Center Marks (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Center_Marks_Example_VBNET.htm)
- [Select All Center Marks (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Center_Marks_Example_VB.htm)
