---
type: method
interface: ISldWorks
member: RemoveFileSaveAsItem2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.RemoveFileSaveAsItem2

Removes a file type from the File > Save As dialog box that was added using ISldWorks::AddFileSaveAsItem2.

## Signature

```csharp
System.Boolean RemoveFileSaveAsItem2(System.Int32 Cookie, System.String MethodName, System.String Description, System.String Extension, System.Int32 DocumentType)
```

## Parameters

- `Cookie` (System.Int32): Cookie specified in ISwAddin::ConnectToSW
- `MethodName` (System.String): Name of the application function used to save the file as specified in ISldWorks::AddFileSaveAsItem2
- `Description` (System.String): File description in the Save as type list
- `Extension` (System.String): File name extension
- `DocumentType` (System.Int32): Type of document to save as defined in swDocumentTypes_e

## Return Value

True if the file type is removed from the Save as type list, false if not

## Remarks

Call this method in your add-in's DisconnectFromSW method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Add and Remove Items to File Save As and Open Menus (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Items_to_File_Save_As_and_Open_Menus_VBNET.htm)
- [Add and Remove Items to File Save As and Open Menus (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Remove_Items_to_File_Save_As_and_Open_Menus_CSharp.htm)

## See Also

- `ISldWorks.AddFileOpenItem3`
- `ISldWorks.RemoveFileOpenItem2`
