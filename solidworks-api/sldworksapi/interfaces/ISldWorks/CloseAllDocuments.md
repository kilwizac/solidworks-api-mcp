---
type: method
interface: ISldWorks
member: CloseAllDocuments
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2006 SP2
categories: [core, documents, ui]
---

# ISldWorks.CloseAllDocuments

Closes all open documents in the SOLIDWORKS Design session.

## Signature

```csharp
System.Boolean CloseAllDocuments(System.Boolean IncludeUnsaved)
```

## Parameters

- `IncludeUnsaved` (System.Boolean):

  - True = Close all documents, including dirty documents
  - False = Close all documents, excluding dirty documents

## Return Value

True if method executes successfully, false if not

## Availability

SOLIDWORKS 2006 SP2, Revision Number 14.2

## Examples

- [Close All Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Close_all_Documents_Example_VB.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_CSharp.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_VBNET.htm)
- [Keep SOLIDWORKS Invisible While Activating Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Keep_SOLIDWORKS_Invisible_While_Activating_Documents_Example_VB.htm)
- [Switch Documents (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Switch_Documents_Example_CSharp.htm)
- [Switch Documents (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Switch_Documents_Example_VBNET.htm)
- [Switch Documents (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Switch_Documents_Example_VB.htm)

## See Also

- `ISldWorks.CloseDoc`
- `ISldWorks.GetOpenDocument`
- `ISldWorks.GetOpenDocumentByName`
- `ISldWorks.OpenDoc6`
- `ISldWorks.ActiveDoc`
- `ISldWorks.IActiveDoc2`
- `ISldWorks.QuitDoc`
- `ISldWorks.GetFirstDocument`
- `ISldWorks.IGetFirstDocument2`
- `ISldWorks.IGetDocuments`
- `ISldWorks.GetDocuments`
- `ISldWorks.GetDocumentCount`
- `ISldWorks.CloseAndReopen`
