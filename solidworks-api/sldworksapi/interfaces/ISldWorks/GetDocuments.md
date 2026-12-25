---
type: method
interface: ISldWorks
member: GetDocuments
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetDocuments

Gets the open documents in this SOLIDWORKS Design session.

## Signature

```csharp
System.Object GetDocuments()
```

## Return Value

Array of open documents in this SOLIDWORKS Design session

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Paths of Open Documents (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Paths_of_Open_Documents_Example_CSharp.htm)
- [Get Paths of Open Documents (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Paths_of_Open_Documents_Example_VBNET.htm)
- [Get Paths of Open Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Paths_of_Open_Documents_Example_VB.htm)

## See Also

- `ISldWorks.CloseAllDocuments`
- `ISldWorks.CloseDoc`
- `ISldWorks.GetDocumentCount`
- `ISldWorks.GetOpenDocument`
- `ISldWorks.GetOpenDocumentByName`
- `ISldWorks.IGetDocuments`
- `ISldWorks.IGetFirstDocument2`
- `ISldWorks.IGetOpenDocumentByName2`
- `ISldWorks.GetFirstDocument`
