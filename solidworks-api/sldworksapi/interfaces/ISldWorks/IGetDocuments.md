---
type: method
interface: ISldWorks
member: IGetDocuments
returns: ModelDoc2
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, ui]
---

# ISldWorks.IGetDocuments

Gets the open documents is this SOLIDWORKS Design session.

## Signature

```csharp
ModelDoc2 IGetDocuments(System.Int32 NumDocuments)
```

## Parameters

- `NumDocuments` (System.Int32): Number of open documents

## Return Value

- in-process, unmanaged C++: Pointer ot an array of open documents in this SOLIDWORKS Design session

- VBA, VB.NET, C#, and C++/CLI: Not supported

See In-process Methods for details about this type of method.

## Remarks

Before calling this method, call ISldWorks::GetDocumentCount to get NumDocuments.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISldWorks.CloseAllDocuments`
- `ISldWorks.CloseDoc`
- `ISldWorks.GetFirstDocument`
- `ISldWorks.GetOpenDocument`
- `ISldWorks.GetOpenDocumentByName`
- `ISldWorks.GetDocuments`
- `ISldWorks.IGetFirstDocument2`
- `ISldWorks.IGetOpenDocumentByName2`
