---
type: method
interface: ISldWorks
member: EnumDocuments2
returns: EnumDocuments2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# ISldWorks.EnumDocuments2

Gets a list of documents currently open in the application.

## Signature

```csharp
EnumDocuments2 EnumDocuments2()
```

## Return Value

Documents enumeration

## Remarks

The list of IModelDoc2 objects contained in the IEnumDocuments2 object contain any open IModelDoc2 pointer. This includes IModelDoc2 objects that may have been opened as file references, for example, from an assembly or drawing.

You might want to use the IModelDoc::Visible property to determine if a particular document has its own window and is visible to the user.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Get List of Open Documents (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_List_of_Open_Documents_Example_CPlusPlus_COM.htm)

## See Also

- `ISldWorks.GetOpenDocument`
- `ISldWorks.GetOpenDocumentByName`
- `ISldWorks.CloseAllDocuments`
- `ISldWorks.CloseDoc`
- `ISldWorks.IGetFirstDocument2`
- `ISldWorks.GetFirstDocument`
- `ISldWorks.ActiveDoc`
- `ISldWorks.IActiveDoc2`
