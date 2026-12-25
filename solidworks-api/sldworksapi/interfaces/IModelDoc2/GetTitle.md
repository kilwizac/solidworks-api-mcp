---
type: method
interface: IModelDoc2
member: GetTitle
returns: System.String
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetTitle

Gets the title of the document that appears in the active window's title bar.

## Signature

```csharp
System.String GetTitle()
```

## Return Value

Title string, usually displayed on the window's title bar

## Remarks

The document name that appears in the window header changes based on your File Explorer settings. If you chose to suppress known file extensions, then the title shown in the window, and returned by this method, varies (for example, Part1.sldprt vs. Part1)

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Detecting In-context Edit (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Edit_In_Context_Example_CPlusPlus_COM.htm)
- [Close Document (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Close_Document_Example_VB.htm)
- [Get Document Information (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Document_Information_Example_VB.htm)
- [Get Names of Components and Window Handle and DIBSECTION (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_VB.htm)
- [Get Names of Open Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Open_Documents_Example_VB.htm)
- [Save Rollbacked Part As Parasolid File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Roll_Backed_Part_as_Parasolid_File_Example_VB.htm)
- [Traverse Bodies (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Bodies_Example_CPlusPlusCLI.htm)
- [Get Names of Configurations Using Variant (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/ConfigurationTraversalCPP.htm)

## See Also

- `IModelDoc2.SetTitle2`
