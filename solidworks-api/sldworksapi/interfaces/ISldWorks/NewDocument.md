---
type: method
interface: ISldWorks
member: NewDocument
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, documents, ui]
---

# ISldWorks.NewDocument

Creates a new document based on the specified template.

## Signature

```csharp
System.Object NewDocument(System.String TemplateName, System.Int32 PaperSize, System.Double Width, System.Double Height)
```

## Parameters

- `TemplateName` (System.String): Fully qualified path and name of the template to use for creating the new document
- `PaperSize` (System.Int32): Size of paper as defined in swDwgPaperSizes_e
- `Width` (System.Double): Width of paper; used only when PaperSize is swDwgPapersUserDefined
- `Height` (System.Double): Height of paper; used only when PaperSize is swDwgPapersUserDefined

## Return Value

Newly created document or NULL if the operation fails

## Remarks

To get the default template filename, use ISldWorks::GetUserPreferenceStringValue.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Combine Assembly Components Into Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Combine_Assembly_Components_into_Part_Example_VB.htm)
- [Dimension Edge in Drawing (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Dimension_Edge_in_Drawing_Example_VB.htm)
- [Insert Conic Curve (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Conic_Curve_Example_CSharp.htm)
- [Insert Conic Curve (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Conic_Curve_Example_VBNET.htm)
- [Insert Conic Curve (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Conic_Curve_Example_VB.htm)
- [Insert Model Annotations (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Model_Annotations_Example_CSharp.htm)
- [Insert Model Annotations (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Model_Annotations_Example_VBNET.htm)
- [Insert Model Annotations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Model_Annotations_Example_VB.htm)
- [Process Body (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Process_Body_Example_CSharp.htm)
- [Process Body (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Process_Body_Example_VBNET.htm)
- [Process Body (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Process_Body_Example_VB.htm)
- [Fill Holes in Part (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Fill_Holes_in_Part_Example_CSharp.htm)
- [Fill Holes in Part (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Fill_Holes_in_Part_Example_VBNET.htm)
- [Fill Holes in Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Fill_Holes_in_Part_Example_VB.htm)

## See Also

- `ISldWorks.GetDocumentTemplate`
- `ISldWorks.INewDocument2`
