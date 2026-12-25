---
type: method
interface: ISldWorks
member: INewDocument2
returns: ModelDoc2
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# ISldWorks.INewDocument2

Creates a new document based on the specified template.

## Signature

```csharp
ModelDoc2 INewDocument2(System.String TemplateName, System.Int32 PaperSize, System.Double Width, System.Double Height)
```

## Parameters

- `TemplateName` (System.String): Name of the template to use for creating the new document
- `PaperSize` (System.Int32): Size of paper as defined in swDwgPaperSizes_e
- `Width` (System.Double): Width of paper; used only when PaperSize is swDwgPapersUserDefined
- `Height` (System.Double): Height of paper; used only when PaperSize is swDwgPapersUserDefined

## Return Value

Newly created document or NULL if the operation fails

## Remarks

To get the default template filename, use ISldWorks::GetUserPreferenceStringValue:
- for parts: swDefaultTemplatePart
- for assemblies: swDefaultTemplateAssembly
- for drawings: swDefaultTemplateDrawing

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Access Assembly (C++)](https://help.solidworks.com/2026/english/api/sldworksapi/Access_Assembly_Example_CPlusPlus_COM.htm)

## See Also

- `ISldWorks.GetDocumentTemplate`
- `ISldWorks.NewDocument`
