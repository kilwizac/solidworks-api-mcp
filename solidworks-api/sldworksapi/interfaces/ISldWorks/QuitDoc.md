---
type: method
interface: ISldWorks
member: QuitDoc
returns: void
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [core, documents, ui]
---

# ISldWorks.QuitDoc

Closes the specified document without saving changes.

## Signature

```csharp
void QuitDoc(System.String Name)
```

## Parameters

- `Name` (System.String): Name of document to close

## Remarks

If you are closing the only document in the SOLIDWORKS Design session and the SOLIDWORKS Design session is a background session, then calling ISldWorks::CloseDoc or this method results in the SOLIDWORKS Design session closing.

You can create a background SOLIDWORKS Design session when the starting a SOLIDWORKS Design session in your application and the session is controlled by the user (ISldWorks::UserControl set to false). To keep the SOLIDWORKS Design session open, set ISldWorks::UserControl to true, which makes the session visible, or you can close your documents at the end of your application's execution.

## Examples

- [Save Rolledbacked Part as Parasolid File (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Save_Roll_Backed_Part_as_Parasolid_File_Example_VB.htm)
- [Add and Delete Appearances from Specific Display States (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_CSharp.htm)
- [Add and Delete Appearances from Specific Display States (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VBNET.htm)
- [Add and Delete Appearances from Specific Display States (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Add_and_Delete_Materials_from_Specific_Display_States_Example_VB.htm)

## See Also

- `ISldWorks.CloseAllDocuments`
- `ISldWorks.ExitApp`
- `ISldWorks.GetFirstDocument`
- `ISldWorks.EnumDocuments2`
- `ISldWorks.GetOpenDocument`
- `ISldWorks.GetOpenDocumentByName`
- `ISldWorks.GetOpenFileName`
- `ISldWorks.IGetFirstDocument2`
- `ISldWorks.IGetOpenDocumentByName2`
- `ISldWorks.LoadFile4`
- `ISldWorks.OpenDoc6`
- `ISldWorks.ActiveDoc`
- `ISldWorks.IActiveDoc2`
