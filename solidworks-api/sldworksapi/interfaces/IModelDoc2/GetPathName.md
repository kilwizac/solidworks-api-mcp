---
type: method
interface: IModelDoc2
member: GetPathName
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetPathName

Gets the full path name for this document, including the file name.

## Signature

```csharp
System.String GetPathName()
```

## Return Value

Full path name for this document including the file name; if the document has not yet been saved, then the string is empty

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get List of Open Documents (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_List_of_Open_Documents_Example_CPlusPlus_COM.htm)
- [Find Total Length of Sketch Segments in Sketch (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Find_Total_Length_of_Sketch_Segments_in_Sketch_Example_VB.htm)
- [Get Active Document Dependents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Active_Document_Dependents_Example_VB.htm)
- [Get File Summary Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_File_Summary_Information_Example_VB.htm)
- [Get Unopened Document Dependents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Unopened_Document_Dependents_Example_VB.htm)
- [Get Paths of Open Documents (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Paths_of_Open_Documents_Example_CSharp.htm)
- [Get Paths of Open Documents (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Paths_of_Open_Documents_Example_VBNET.htm)
- [Get Paths of Open Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Paths_of_Open_Documents_Example_VB.htm)
- [Get List of Configurations (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_List_Of_Configurations_Example_CSharp.htm)
- [Get List of Configurations (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_List_Of_Configurations_Example_VBNET.htm)
- [Get List of Configurations (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_List_Of_Configurations_Example_VB.htm)

## See Also

- `IComponent2.GetPathName`
- `IComponent2.GetImportedPath`
