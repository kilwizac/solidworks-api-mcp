---
type: method
interface: ISldWorks
member: GetDocumentCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetDocumentCount

Gets the number of open documents in the current SOLIDWORKS Design session.

## Signature

```csharp
System.Int32 GetDocumentCount()
```

## Return Value

Number of open documents

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Get Paths of Open Documents (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Paths_of_Open_Documents_Example_CSharp.htm)
- [Get Paths of Open Documents (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Paths_of_Open_Documents_Example_VBNET.htm)
- [Get Paths of Open Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Paths_of_Open_Documents_Example_VB.htm)

## See Also

- `ISldWorks.GetDocuments`
- `ISldWorks.IGetDocuments`
- `ISldWorks.GetFirstDocument`
- `ISldWorks.IGetFirstDocument2`
- `ISldWorks.GetOpenDocument`
- `ISldWorks.IGetOpenDocumentByName2`
- `ISldWorks.GetOpenDocumentByName`
- `ISldWorks.CloseAllDocuments`
- `ISldWorks.CloseDoc`
