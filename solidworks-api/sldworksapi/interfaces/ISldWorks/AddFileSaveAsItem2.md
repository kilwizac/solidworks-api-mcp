---
type: method
interface: ISldWorks
member: AddFileSaveAsItem2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.AddFileSaveAsItem2

Adds a file type to the SOLIDWORKS File > Save As dialog box.

## Signature

```csharp
System.Boolean AddFileSaveAsItem2(System.Int32 Cookie, System.String MethodName, System.String Description, System.String Extension, System.Int32 DocumentType)
```

## Parameters

- `Cookie` (System.Int32): Cookie specified in ISwAddin::ConnectToSW
- `MethodName` (System.String): Name of the application function used to save the file (see Remarks)
- `Description` (System.String): File description in the Save as type list
- `Extension` (System.String): File name extension
- `DocumentType` (System.Int32): Type of document to save as defined in swDocumentTypes_e

## Return Value

True if the file type is added to the Save as type list, false if not

## Remarks

Call this method in your add-in's ConnectToSW method.

Implement the function specified by MethodName with a string parameter that is the file name.

If your application is unloaded using the Add-In Manager, then you must remove any file types added with this method using ISldWorks::RemoveFileSaveAsItem2.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Add and Remove Items to File Save As and Open Menus (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Items_to_File_Save_As_and_Open_Menus_VBNET.htm)
- [Add and Remove Items to File Save As and Open Menus (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Items_to_File_Save_As_and_Open_Menus_CSharp.htm)

## See Also

- `ISldWorks.AddFileOpenItem3`
- `ISldWorks.RemoveFileOpenItem2`
