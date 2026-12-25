---
type: method
interface: ISldWorks
member: IGetFirstDocument2
returns: ModelDoc2
docset: sldworksapi
deprecated: false
since_version: 1998Plus
categories: [core, documents, ui]
---

# ISldWorks.IGetFirstDocument2

Gets the document opened first in this SOLIDWORKS Design session.

## Signature

```csharp
ModelDoc2 IGetFirstDocument2()
```

## Return Value

Document first opened

## Remarks

If the document first opened is an assembly, then this method returns the name of the first component document opened in that assembly.

## Availability

SOLIDWORKS 98Plus, datecode 1998319

## See Also

- `ISldWorks.GetFirstDocument`
- `ISldWorks.ActiveDoc`
- `ISldWorks.IActiveDoc2`
- `ISldWorks.EnumDocuments2`
- `ISldWorks.GetOpenDocument`
- `ISldWorks.GetOpenDocumentByName`
- `ISldWorks.CloseAllDocuments`
- `ISldWorks.CloseDoc`
