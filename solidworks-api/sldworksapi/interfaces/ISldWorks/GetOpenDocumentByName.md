---
type: method
interface: ISldWorks
member: GetOpenDocumentByName
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, documents, file-io, ui]
---

# ISldWorks.GetOpenDocumentByName

Gets the open document with the specified name.

## Signature

```csharp
System.Object GetOpenDocumentByName(System.String DocumentName)
```

## Parameters

- `DocumentName` (System.String): Fully qualified name of the open document (path, filename, and file extension)

## Return Value

Open model document or NULL if the operation fails

## Remarks

Only call this method for a document that has already been opened in its own window. If you call this method for a document that has not been opened in its own window, then methods on the returned object may not work as expected.

This method is useful for getting a SOLIDWORKS document object when you only have the document name. For example, SOLIDWORKS event FileOpenNotify2 provides the file name of the document opened, and you can use that name with this method to get the document's object pointer.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## Examples

- [Get Differences Between Parts (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Differences_Between_Parts_Example_VB.htm)

## See Also

- `ISldWorks.CloseAllDocuments`
- `ISldWorks.CloseDoc`
- `ISldWorks.GetFirstDocument`
- `ISldWorks.GetOpenDocument`
- `ISldWorks.IGetFirstDocument2`
- `ISldWorks.EnumDocuments2`
- `ISldWorks.IGetOpenDocumentByName2`
- `ISldWorks.GetDocumentCount`
- `ISldWorks.GetDocuments`
- `ISldWorks.IGetDocuments`
