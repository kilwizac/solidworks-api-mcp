---
type: method
interface: IAnnotation
member: Select3
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2004 SP0
categories: [dimensions, selections]
---

# IAnnotation.Select3

Selects this annotation and marks it.

## Signature

```csharp
System.Boolean Select3(System.Boolean Append, SelectData Data)
```

## Parameters

- `Append` (System.Boolean): True appends this selection to the current selection list, false replaces the current selection list with this selection
- `Data` (SelectData): Pointer to the ISelectData object

## Return Value

True if the annotation was selected, false if not

## Availability

SOLIDWORKS 2004 FCS, Revision Number 12

## Examples

- [Get Corresponding Note in Assembly (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Note_in_Assembly_Example_VB.htm)
- [Get Corresponding Note in Part (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Corresponding_Note_in_Part_Example_VB.htm)
- [Insert Model Annotations (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Model_Annotations_Example_CSharp.htm)
- [Insert Model Annotations (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Model_Annotations_Example_VBNET.htm)
- [Insert Model Annotations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_Model_Annotations_Example_VB.htm)
- [Select All Center Marks (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Center_Marks_Example_CSharp.htm)
- [Select All Center Marks (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Center_Marks_Example_VBNET.htm)
- [Select All Center Marks (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Select_All_Center_Marks_Example_VB.htm)
