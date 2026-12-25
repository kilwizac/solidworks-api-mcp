---
type: method
interface: ISldWorks
member: GetTemplateSizes
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2001 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetTemplateSizes

Gets the sheet properties from a template document.

## Signature

```csharp
System.Object GetTemplateSizes(System.String FileName)
```

## Parameters

- `FileName` (System.String): Name of template with full directory path

## Return Value

Array of 3 doubles containing the paper size, width, and height

## Availability

SOLIDWORKS 2001 FCS, Revision Number 9.0

## Examples

- [Get Drawing Template Size (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Drawing_Template_Size_Example_VB.htm)

## See Also

- `ISldWorks.IGetTemplateSizes`
- `ISldWorks.GetDocumentTemplate`
- `ISldWorks.PreSelectDwgTemplateSize`
