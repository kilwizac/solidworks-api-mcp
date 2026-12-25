---
type: method
interface: ISldWorks
member: GetFirstDocument
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 1998Plus
categories: [core, documents, ui]
---

# ISldWorks.GetFirstDocument

Gets the document opened first in this SOLIDWORKS Design session.

## Signature

```csharp
System.Object GetFirstDocument()
```

## Return Value

Document first opened

## Remarks

If the document first opened is an assembly, then this method returns the name of the first component document opened in that assembly.

## Availability

SOLIDWORKS 98Plus, datecode 1998319

## Examples

- [Determine If Document is Dirty (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Determine_if_Document_is_Dirty_Example_VB.htm)
- [Get Names of Open Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Open_Documents_Example_VB.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_CSharp.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_VBNET.htm)
- [Get Names of Components, Window Handles, and DIBSECTIONs (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Names_of_Components_and_Window_Handle,_and_DIBSECTION_Example_VB.htm)

## See Also

- `ISldWorks.IGetFirstDocument2`
- `ISldWorks.ActiveDoc`
- `ISldWorks.IActiveDoc2`
- `ISldWorks.EnumDocuments2`
- `ISldWorks.GetOpenDocument`
- `ISldWorks.GetOpenDocumentByName`
- `ISldWorks.CloseDoc`
- `ISldWorks.CloseAllDocuments`
- `ISldWorks.GetDocumentCount`
- `ISldWorks.GetDocuments`
- `ISldWorks.IGetDocuments`
